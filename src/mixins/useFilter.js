import { VALUE_TYPE, COMPONENT_TYPE } from '../constants/key'
import { getDefaultTime } from '../utils/time'

export default {
  emits: ['search'],
  data() {
    return {
      filterForm: {},
      finalFilterList: [],
      optionObj: {},
    }
  },
  watch: {
    filterList: {
      handler(newVal) {
        this.finalFilterList = newVal.map(item => {
          const attrObj = {}

          if (item.componentAttr) {
            const attr = JSON.parse(item.componentAttr)
            Object.keys(attr).forEach(key => {
              attrObj[key] = attr[key]
            })
          }
          item.componentType =
            item.valueType == VALUE_TYPE.COMPONENT
              ? item.value
              : item.valueType == VALUE_TYPE.FROM_DYNAMIC
                ? COMPONENT_TYPE.SELECT
                : COMPONENT_TYPE.INPUT

          if (item.componentType == COMPONENT_TYPE.SELECT) {
            if (attrObj.multiple) {
              if (item.allOptionName) {
                this.filterForm[item.parameterCode] = [0]
              } else {
                this.filterForm[item.parameterCode] = []
              }
            } else {
              this.filterForm[item.parameterCode] = 0
            }
          }
          if (item.componentType == COMPONENT_TYPE.INPUT) {
            this.filterForm[item.parameterCode] = ''
          }
          if (
            item.componentType == COMPONENT_TYPE.MONTH_RANGE_COMPONENT ||
            item.componentType == COMPONENT_TYPE.MONTH_COMPONENT
          ) {
            this.filterForm[item.parameterCode] = getDefaultTime(attrObj.defaultTimeText)
          }
          return {
            ...item,
            componentStyle: item.componentStyle ? JSON.parse(item.componentStyle) : {},
            attrObj,
          }
        })
      },
      immediate: true,
    },
  },
  methods: {
    returnTime(time, item) {
      this.filterForm[item.parameterCode] = [time.startTime, time.endTime]
      if (item.componentType == COMPONENT_TYPE.TIME_COMPONENT) {
        //时间筛选固定参数timeType，日传1，年月传2
        this.filterForm['timeType'] = time.timeType
      }
    },
    async getInitOptions() {
      // 遍历 filterList，处理每个需要获取选项的项
      for (const item of this.filterList) {
        if (item.valueType == VALUE_TYPE.FROM_DYNAMIC) {
          await this.getOptions(item)
        }
      }
      this.$emit('search', this.filterForm)
    },
    /* 有关联选项，值变化时，获取对应关联项的选项 */
    changeFilter(filterValue) {
      if (
        filterValue.componentType == COMPONENT_TYPE.SELECT &&
        filterValue.attrObj &&
        filterValue.attrObj.multiple &&
        filterValue.allOptionName
      ) {
        const lastValue =
          this.filterForm[filterValue.parameterCode] &&
          this.filterForm[filterValue.parameterCode].slice(-1)[0]
        if (lastValue == 0) {
          this.filterForm[filterValue.parameterCode] = [0]
        } else {
          this.filterForm[filterValue.parameterCode] = this.filterForm[
            filterValue.parameterCode
          ].filter(v => v !== 0)
        }
      }
      if (filterValue.connectSelectorBIParameterCodeList) {
        //从当前的参数中寻找是否有关联的参数，存在就获取下一级的选项
        this.filterList.forEach(item => {
          if (filterValue.connectSelectorBIParameterCodeList.includes(item.parameterCode)) {
            this.getOptions(item)
          }
        })
      }
    },
    async getOptions(data) {
      const value = data
      const filterParameterList = []
      this.optionObj[value.parameterCode] = []
      const attrObj = {}
      if (value.componentAttr) {
        const attr = JSON.parse(value.componentAttr)
        Object.keys(attr).forEach(key => {
          attrObj[key] = attr[key]
        })
      }
      // 处理参数
      value.selectorBIParameterItemList.forEach(item => {
        if (item.valueType === VALUE_TYPE.FROM_DYNAMIC && this.filterForm[item.parameterCode]) {
          filterParameterList.push({
            parameterCode: item.parameterCode,
            valueList: [this.filterForm[item.value]],
          })
        } else if (item.valueType === VALUE_TYPE.STATIC) {
          filterParameterList.push({
            parameterCode: item.parameterCode,
            valueList: [item.value],
          })
        }
      })
      // 获取选项数据
      this.loading = true
      const res = await this.service.getSelectOptions({
        biSubjectId: this.currentId,
        selectorSubjectId: parseInt(value.value),
        filterParameterList: filterParameterList,
      })
      this.loading = false
      if (res.success && res.data) {
        this.optionObj[value.parameterCode] = res.data.list || []
        if (value.allOptionName) {
          this.filterForm[value.parameterCode] = attrObj.multiple ? [0] : 0
        } else {
          if (attrObj.multiple && res.data.list.length) {
            this.filterForm[value.parameterCode] = [res.data.list[0].optionValue]
          } else {
            this.filterForm[value.parameterCode] = res.data.list[0].optionValue
          }
          if (value.connectSelectorBIParameterCodeList.length) {
            // 非全部项的时候，有关联项，获取关联项的选项
            for (const code of value.connectSelectorBIParameterCodeList) {
              const filterItem = this.filterList.find(cItem => cItem.parameterCode === code)
              if (filterItem) {
                await this.getOptions(filterItem)
              }
            }
          }
        }
      }
    },
    canSearch() {
      let canSearch = true
      this.filterList.forEach(item => {
        if (item.componentType == COMPONENT_TYPE.TIME_COMPONENT) {
          if (!this.filterForm[item.parameterCode][0] || !this.filterForm[item.parameterCode][1]) {
            // TODO
            // this.$message.error('请选择时间')
            canSearch = false
            return
          }
          if (this.filterForm[item.parameterCode][0] > this.filterForm[item.parameterCode][1]) {
            // TODO
            // this.$message.error('开始时间不得大于结束时间')
            canSearch = false
            return
          }
        }
      })
      return canSearch
    },
    getFilter() {
      if (this.canSearch()) {
        this.$emit('search', this.filterForm)
      }
    },
  },
}

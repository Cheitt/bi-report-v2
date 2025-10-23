import { VALUE_TYPE } from '../constants/key'
import { customSort } from '../utils/sort'
export default {
  data() {
    return {
      loading: false,
      finalDesignData: null,
      subjectDescription: '',
      hasTotalData: 0,
      summeryNum: 0,
      isShowIndex: false,
      allFilterList: [], //所有动态参数
      tableHeight: 0,
      originalDataList: [], //全部数据
      sortedDataList: [], //排序后数据
      dataList: [], //当前页数据
      totalData: {}, //合计行数据
      total: 0, //总数据条数
      currentSortInfo: {
        prop: '',
        order: '',
      }, //当前排序信息
      pageSize: 20,
      pageIndex: 1,
    }
  },
  computed: {
    // 过滤从用户信息获取的后的动态参数
    filterList() {
      const list = this.finalDesignData || []
      this.allFilterList = list.filterParameterList || []
      return (
        this.allFilterList.filter(item => {
          return item.valueType == VALUE_TYPE.COMPONENT || item.valueType == VALUE_TYPE.FROM_DYNAMIC
        }) || []
      )
    },
    columnList() {
      const list = this.finalDesignData || []
      return (
        (list.biSubjectFieldList &&
          list.biSubjectFieldList.map(item => {
            const attrObj = {}
            item.fieldStyle &&
              item.fieldStyle.split(';').map(item => {
                const [key, value] = item.split(':')
                if (value) {
                  attrObj[key] = value
                }
              })
            return {
              label: item.fieldShowName,
              prop: item.fieldCode,
              attr: attrObj,
              fieldFunction: item.fieldFunction,
              defaultValue: item.defaultValue,
            }
          })) ||
        []
      )
    },
  },
  watch: {
    service: {
      immediate: true,
      handler(newService) {
        if (newService && this.currentId) {
          this.init()
        }
      },
    },
    currentId: {
      immediate: true,
      handler(newId) {
        if (this.service && newId) {
          this.init()
        }
      },
    },
  },
  methods: {
    async init() {
      if (this._initialized) return // 防止重复初始化
      this._initialized = true

      await this.getDetail()
      this.$refs.filterRef?.getInitOptions()
    },
    async getDetail() {
      this.loading = true
      const res = await this.service.fetchDetail(this.currentId)
      this.loading = false
      if (res.success) {
        this.finalDesignData = res.data
        this.subjectDescription = res.data.subjectDescription
        //TODO add
        // this.hasTotalData = res.data.hasTotalData
        this.hasTotalData = 1
        if (res.data.subjectStyle) {
          const subjectStyle = JSON.parse(res.data.subjectStyle)
          this.summeryNum = subjectStyle.summeryNum ? parseInt(subjectStyle.summeryNum) : 0
          this.isShowIndex = subjectStyle.isShowIndex == false ? false : true
          this.getTableHeight()
        }
      }
      // this.loading = false
    },

    getTableHeight() {
      this.$nextTick(() => {
        const alertElement = document.querySelector('.blue-warning')
        const filterElement = document.querySelector('.filter-box')
        const paginationElement = document.querySelector('.pagination-box')
        this.tableHeight =
          this.reportHeight -
          (alertElement ? alertElement.clientHeight : 0) -
          (filterElement ? filterElement.clientHeight : 0) -
          (paginationElement ? paginationElement.clientHeight : 0)
      })
    },
    /* 处理筛选项 */
    dealData(filterObj) {
      const filterParameterList = []
      // 从组件或者动态选项获取valueType=1,3
      this.allFilterList.map(item => {
        if (item.valueType == VALUE_TYPE.COMPONENT || item.valueType == VALUE_TYPE.FROM_DYNAMIC) {
          if (Array.isArray(filterObj[item.parameterCode])) {
            //数组类型value直接附值
            filterParameterList.push({
              parameterCode: item.parameterCode,
              valueList: filterObj[item.parameterCode],
            })
          } else if (filterObj[item.parameterCode]) {
            //单个值类型value包在数组内
            filterParameterList.push({
              parameterCode: item.parameterCode,
              valueList: [filterObj[item.parameterCode]],
            })
          }
          //如果为时间筛选组件，传timeType
          // if (item.componentType == COMPONENT_TYPE.TIME_COMPONENT) {
          //   filterParameterList.push({
          //     parameterCode: 'timeType',
          //     valueList: [filterObj['timeType']],
          //   })
          // }
        }
      })
      return filterParameterList
    },
    search(filterForm) {
      const filterParameterList = this.dealData(filterForm, this.currentId)
      this.getResult(filterParameterList)
    },
    /* 获取结果 */
    async getResult(filterParameterList) {
      this.loading = true
      const res = await this.service.getResult({
        biSubjectId: this.currentId,
        filterParameterList: filterParameterList,
      })
      this.loading = false
      if (res.success) {
        if (this.hasTotalData > 0) {
          this.originalDataList = res.data.dataList.slice(0, res.data.dataList.length - 1)
          this.totalData = res.data.dataList[res.data.dataList.length - 1]
        } else {
          this.originalDataList = res.data.dataList
          this.totalData = {}
        }
        // this.total = this.totalData.dataTotal || 0
        this.total = this.originalDataList.length || 0
        this.sortedDataList = this.originalDataList
        this.dataList = this.originalDataList.slice(
          (this.pageIndex - 1) * this.pageSize,
          this.pageIndex * this.pageSize
        )
        if (this.currentSortInfo.prop && this.currentSortInfo.order) {
          this.sortData(this.currentSortInfo)
        }
      }
    },
    sortData(sortInfo) {
      this.currentSortInfo = sortInfo
      this.pageIndex = 1
      if (!sortInfo.prop || !sortInfo.order) {
        // 如果没有排序信息，恢复原始数据
        this.dataList = this.originalDataList.slice(
          (this.pageIndex - 1) * this.pageSize,
          this.pageIndex * this.pageSize
        )
        return
      }
      // 找到对应的列配置，获取 fieldFunction
      const column = this.columnList.find(col => col.prop === sortInfo.prop)
      const fieldFunction = column.fieldFunction || ''
      const defaultValue = column.defaultValue || ''
      // 对 originalDataList 进行排序
      const sortedData = [...this.originalDataList].sort((a, b) => {
        const result = customSort(a, b, sortInfo.prop, fieldFunction, defaultValue)
        // 根据排序方向调整结果
        return sortInfo.order === 'descending' ? -result : result
      })
      this.sortedDataList = sortedData
      // 更新当前页数据
      this.dataList = sortedData.slice(
        (this.pageIndex - 1) * this.pageSize,
        this.pageIndex * this.pageSize
      )
    },
    /* 分页 */
    changePage() {
      console.log(this.pageIndex, this.pageSize)
      this.dataList = this.sortedDataList.slice(
        (this.pageIndex - 1) * this.pageSize,
        this.pageIndex * this.pageSize
      )
    },
  },
  // async mounted() {
  //   await this.getDetail()
  //   this.$refs.filterRef.getInitOptions()
  // },
}

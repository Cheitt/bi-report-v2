<template>
  <el-table
    ref="normalTableRef"
    fit
    highlight-current-row
    stripe
    :data="dataList"
    :height="tableHeight"
    v-bind="$attrs"
    :show-summary="hasTotalData == 1"
    :summary-method="getSummaries"
    @sort-change="sortData"
  >
    <el-table-column
      v-if="isShowIndex"
      type="index"
      width="80"
      label="序号"
      align="center"
      fixed="left"
    >
      <template #default="scope">
        <span>
          {{
            pageSize && pageIndex ? (pageIndex - 1) * pageSize + scope.$index + 1 : scope.$index + 1
          }}
        </span>
      </template>
    </el-table-column>
    <el-table-column
      v-for="item in finalColumnList"
      :key="item.label"
      :label="item.label"
      :prop="item.prop"
      v-bind="mergeAttrMethod(item.attr)"
    >
      <template #header>
        <span style="white-space: pre-wrap">{{ item.label }}</span>
        <el-tooltip
          v-if="item.attr && item.attr.slotTip"
          effect="dark"
          placement="top"
          :content="item.attr.slotTip"
        >
          <i class="el-icon-question cursor-pointer"></i>
        </el-tooltip>
      </template>
      <template v-if="item.children">
        <el-table-column
          v-for="childItem in item.children"
          :key="childItem.label"
          :label="childItem.label"
          :prop="childItem.prop"
          v-bind="mergeAttrMethod(childItem.attr)"
        >
          <template #header>
            <span style="white-space: pre-wrap">{{ childItem.label }}</span>
            <el-tooltip
              v-if="childItem.attr && childItem.attr.slotTip"
              effect="dark"
              placement="top"
              :content="childItem.attr.slotTip"
            >
              <svg-icon class="cursor-pointer tip-icon ml5" name="common-ic_tip" />
            </el-tooltip>
          </template>
        </el-table-column>
      </template>
    </el-table-column>
  </el-table>
</template>
<script>
export default {
  name: 'ReportTable',
  props: {
    pageSize: {
      type: Number,
      default: 20,
    },
    pageIndex: {
      type: Number,
      default: 1,
    },
    dataList: {
      type: Array,
      default: () => [],
    },
    total: {
      type: Number,
      default: 0,
    },
    totalData: {
      type: Object,
      default: () => {},
    },
    columnList: {
      type: Array,
      default: () => [],
    },
    summarySum: {
      type: Number,
      default: 0,
    },
    hasTotalData: {
      type: Number,
      default: -1,
    },
    tableHeight: {
      type: Number,
      default: 500,
    },
    isShowIndex: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['sortData'],
  data() {
    return {
      finalColumnList: [],
    }
  },
  watch: {
    columnList: {
      handler(newVal) {
        this.finalColumnList = []
        newVal.forEach(item => {
          if (item.label.includes('-')) {
            const [parentLabel, childLabel] = item.label.split('-')
            const parentItem = this.finalColumnList.find(col => col.label === parentLabel)
            if (!parentItem) {
              // 如果父级不存在，创建新的父级
              this.finalColumnList.push({
                label: parentLabel,
                prop: '',
                fieldFunction: '',
                children: [
                  {
                    label: childLabel,
                    prop: item.prop,
                    attr: item.attr,
                    fieldFunction: item.fieldFunction,
                  },
                ],
              })
            } else {
              // 如果父级已存在，添加子级
              parentItem.children &&
                parentItem.children.push({
                  label: childLabel,
                  prop: item.prop,
                  attr: item.attr,
                  fieldFunction: item.fieldFunction,
                })
            }
          } else {
            // 没有 - 的直接添加
            this.finalColumnList.push(item)
          }
        })
      },
      deep: true,
      immediate: true,
    },
  },
  methods: {
    getSummaries() {
      const tempData = this.totalData
      const summary = ['']
      if (tempData) {
        this.columnList.map(item => {
          summary.push(tempData[item.prop])
        })
      }
      summary[0] = summary[this.summarySum - 1]
      for (let i = 1; i < this.summarySum; i++) {
        summary[i] = '--'
      }
      return summary
    },
    //合并属性值
    mergeAttrMethod(attr) {
      Object.keys(attr).forEach(key => {
        const value = attr[key]
        if (value === 'true') {
          attr[key] = true
        } else if (value === 'false') {
          attr[key] = false
        }
      })
      return {
        align: 'center',
        ...attr,
      }
    },
    sortData(data) {
      this.$emit('sortData', data)
    },
  },
}
</script>

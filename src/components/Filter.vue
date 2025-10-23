<template>
  <div class="filter-box">
    <template v-for="(item, index) in finalFilterList">
      <!-- 输入框 -->
      <el-input
        v-if="item.componentType == COMPONENT_TYPE.INPUT"
        v-bind="item.attrObj"
        :key="index"
        v-model="filterForm[item.parameterCode]"
        class="margin-left-10"
        :style="mergeStyle(COMPONENT_TYPE.INPUT, item.componentStyle)"
      />
      <!-- 选择器 -->
      <!-- 显示：如果设置成单条不显示，则选项长度为1时隐藏 -->
      <el-select
        v-if="item.componentType == COMPONENT_TYPE.SELECT"
        v-bind="item.attrObj"
        :key="index"
        v-model="filterForm[item.parameterCode]"
        class="margin-left-10"
        :style="mergeStyle(COMPONENT_TYPE.SELECT, item.componentStyle)"
        @change="changeFilter(item)"
      >
        <!--设置全部选项名称时，显示全部选项 -->
        <el-option v-if="item.allOptionName" :label="item.allOptionName" :value="0" />
        <el-option
          v-for="option in optionObj[item.parameterCode]"
          :key="option.optionValue"
          :label="option.optionName"
          :value="option.optionValue"
        />
      </el-select>
      <!-- 日期选择器（月）-->
      <el-date-picker
        v-if="item.componentType == COMPONENT_TYPE.MONTH_COMPONENT"
        :key="index"
        v-model="filterForm[item.parameterCode]"
        class="margin-left-10"
        type="month"
        :disabled-date="disabledDate"
        v-bind="item.attrObj"
        value-format="YYYY-MM-DD HH:mm:ss"
        :style="mergeStyle(COMPONENT_TYPE.MONTH_COMPONENT, item.componentStyle)"
      />
      <!-- 日期选择器（月范围） -->
      <el-date-picker
        v-if="item.componentType == COMPONENT_TYPE.MONTH_RANGE_COMPONENT"
        :key="index"
        v-model="filterForm[item.parameterCode]"
        type="monthrange"
        :disabled-date="disabledDate"
        value-format="YYYY-MM-DD HH:mm:ss"
        :style="mergeStyle(COMPONENT_TYPE.MONTH_RANGE_COMPONENT, item.componentStyle)"
        range-separator="至"
        start-placeholder="开始月份"
        end-placeholder="结束月份"
        v-bind="item.attrObj"
      />
      <!-- 时间筛选组件 -->
      <timer-picker
        v-if="item.componentType == COMPONENT_TYPE.TIME_COMPONENT"
        :key="index"
        class="margin-left-10"
        @return-time="time => returnTime(time, item)"
      />
    </template>
    <template v-if="filterList && filterList.length > 0">
      <el-button type="primary" class="margin-left-10" @click="getFilter">搜索</el-button>
      <el-button type="primary" class="margin-left-10">导出</el-button>
    </template>
  </div>
</template>
<script>
import { COMPONENT_TYPE } from '../constants/key'
import TimerPicker from './TimerPicker.vue'
import dayjs from 'dayjs'
import useFilter from '../mixins/useFilter'
export default {
  components: {
    TimerPicker,
  },
  mixins: [useFilter],
  props: {
    service: {
      type: Object,
      required: true,
    },
    currentId: {
      type: Number,
      required: true,
    },
    filterList: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      COMPONENT_TYPE,
    }
  },
  methods: {
    mergeStyle(componentType, style) {
      // 默认宽度160px
      if (componentType == COMPONENT_TYPE.INPUT || componentType == COMPONENT_TYPE.SELECT) {
        return Object.assign({ width: '160px' }, style || {})
      } else {
        return style
      }
    },
    disabledDate(time) {
      return time.getTime() > dayjs().endOf('day').valueOf()
    },
  },
}
</script>

<style scoped lang="scss">
.filter-box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  padding-bottom: 10px;
}
.margin-left-10 {
  margin-left: 10px;
}
</style>

<template>
  <div class="time-picker">
    <el-radio-group v-model="timeType" @change="timeChange">
      <el-radio-button value="yesterday">昨日</el-radio-button>
      <el-radio-button value="today">今日</el-radio-button>
      <el-radio-button value="week">本周</el-radio-button>
      <el-radio-button value="month">本月</el-radio-button>
      <el-radio-button value="year">本年</el-radio-button>
      <el-radio-button value="custom">自定义</el-radio-button>
    </el-radio-group>
    <el-select
      v-if="timeType == 'custom'"
      v-model="customType"
      class="custom-type-select"
      @change="customTypeChange"
    >
      <el-option label="按年" value="year" />
      <el-option label="按月" value="month" />
      <el-option label="按日" value="day" />
    </el-select>
    <!-- 年 -->
    <div v-if="customType == 'year'" class="custom-year-picker">
      <el-date-picker
        v-model="timeRange[0]"
        style="width: 100px; margin-left: 10px"
        type="year"
        :disabled-date="disabledDate"
        placeholder="开始年份"
        value-format="YYYY-MM-DD HH:mm:ss"
        @change="customTimeChange('year1')"
      />
      <span style="margin: 0 5px">-</span>
      <el-date-picker
        v-model="timeRange[1]"
        style="width: 100px"
        type="year"
        value-format="YYYY-MM-DD HH:mm:ss"
        placeholder="结束年份"
        :disabled-date="disabledDate"
        @change="customTimeChange('year2')"
      />
    </div>
    <!-- 月 -->
    <el-date-picker
      v-if="customType == 'month'"
      v-model="timeRange"
      style="flex-grow: 0; width: 250px; margin-left: 10px"
      type="monthrange"
      range-separator="至"
      start-placeholder="开始月份"
      end-placeholder="结束月份"
      value-format="YYYY-MM-DD HH:mm:ss"
      :disabled-date="disabledDate"
      @change="customTimeChange('month')"
    />
    <!-- 日 -->
    <el-date-picker
      v-if="customType == 'day'"
      v-model="timeRange"
      style="flex-grow: 0; width: 250px; margin-left: 10px"
      type="daterange"
      range-separator="至"
      start-placeholder="开始日期"
      end-placeholder="结束日期"
      value-format="YYYY-MM-DD HH:mm:ss"
      :disabled-date="disabledDate"
      @change="customTimeChange('day')"
    />
  </div>
</template>
<script>
import dayjs from 'dayjs'
export default {
  emits: ['returnTime'],
  data() {
    return {
      timeType: 'today',
      customType: '',
      timeRange: ['', ''],
      timeData: {
        startTime: '',
        endTime: '',
      },
      timeTypeMap: {
        yesterday: 1,
        today: 1,
        week: 1,
        month: 2,
        year: 2,
        custom: {
          day: 1,
          month: 2,
          year: 2,
        },
      },
    }
  },
  watch: {
    timeData: {
      handler(newVal) {
        this.$emit('returnTime', {
          timeType:
            this.timeType != 'custom'
              ? this.timeTypeMap[this.timeType]
              : this.timeTypeMap.custom[this.customType],
          startTime: newVal.startTime,
          endTime: newVal.endTime,
        })
      },
      immediate: true,
      deep: true,
    },
  },
  mounted() {
    this.timeData.startTime = dayjs().format('YYYY-MM-DD 00:00:00')
    this.timeData.endTime = dayjs().format('YYYY-MM-DD 23:59:59')
  },
  methods: {
    timeChange() {
      this.timeRange = ['', '']
      this.customType = ''
      this.timeData.startTime = ''
      this.timeData.endTime = ''
      switch (this.timeType) {
        case 'yesterday':
          this.timeData.startTime = dayjs().subtract(1, 'day').format('YYYY-MM-DD 00:00:00')
          this.timeData.endTime = dayjs().subtract(1, 'day').format('YYYY-MM-DD 23:59:59')
          break
        case 'today':
          this.timeData.startTime = dayjs().format('YYYY-MM-DD 00:00:00')
          this.timeData.endTime = dayjs().format('YYYY-MM-DD 23:59:59')
          break
        case 'week':
          this.timeData.startTime = dayjs().startOf('week').format('YYYY-MM-DD 00:00:00')
          this.timeData.endTime = dayjs().endOf('week').format('YYYY-MM-DD 23:59:59')
          break
        case 'month':
          this.timeData.startTime = dayjs().startOf('month').format('YYYY-MM-DD 00:00:00')
          this.timeData.endTime = dayjs().endOf('month').format('YYYY-MM-DD 23:59:59')
          break
        case 'year':
          this.timeData.startTime = dayjs().startOf('year').format('YYYY-MM-DD 00:00:00')
          this.timeData.endTime = dayjs().endOf('year').format('YYYY-MM-DD 23:59:59')
          break
        case 'custom':
          break
      }
    },
    disabledDate(time) {
      return time.getTime() > dayjs().endOf('day').valueOf()
    },
    customTypeChange() {
      this.timeRange = ['', '']
      this.timeData.startTime = ''
      this.timeData.endTime = ''
    },
    customTimeChange(value) {
      switch (value) {
        case 'year1':
          this.timeData.startTime = this.timeRange[0]
            ? dayjs(this.timeRange[0]).startOf('year').format('YYYY-MM-DD 00:00:00')
            : ''
          break
        case 'year2':
          this.timeData.endTime = this.timeRange[1]
            ? dayjs(this.timeRange[1]).endOf('year').format('YYYY-MM-DD 23:59:59')
            : ''
          break
        case 'month':
          this.timeData.startTime = this.timeRange[0]
            ? dayjs(this.timeRange[0]).startOf('month').format('YYYY-MM-DD 00:00:00')
            : ''
          break
        case 'day':
          this.timeData.startTime = this.timeRange[0]
            ? dayjs(this.timeRange[0]).format('YYYY-MM-DD 00:00:00')
            : ''
          this.timeData.endTime = this.timeRange[1]
            ? dayjs(this.timeRange[1]).format('YYYY-MM-DD 23:59:59')
            : ''
      }
    },
  },
}
</script>
<style scoped lang="scss">
.time-picker {
  display: flex;
  align-items: center;
  justify-content: flex-end;
}
.custom-type-select {
  width: 100px;
  margin-left: 10px;
}
:deep(.el-radio-group) {
  flex-wrap: nowrap;
}
</style>

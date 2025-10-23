<template>
  <div v-loading="loading" class="report-v2">
    <el-alert
      v-if="subjectDescription"
      class="blue-warning"
      :closable="false"
      show-icon
      type="warning"
    >
      <template #title>
        <!-- 可换行 -->
        <div class="subject-description">{{ subjectDescription }}</div>
      </template>
    </el-alert>
    <report-filter
      ref="filterRef"
      :filter-list="filterList"
      :current-id="currentId"
      :service="service"
      @search="search"
    />
    <report-table
      :page-size="pageSize"
      :page-index="pageIndex"
      :summery-num="summeryNum"
      :is-show-index="isShowIndex"
      :data-list="dataList"
      :table-height="tableHeight"
      :total="total"
      :total-data="totalData"
      :column-list="columnList"
      @sort-data="sortData"
    />
    <pagination
      v-if="hasPage"
      v-model:limit="pageSize"
      v-model:page="pageIndex"
      :hide-on-single-page="false"
      :total="total"
      @pagination="changePage"
    />
  </div>
</template>

<script>
import { injectWcCssIfNeeded } from './inject-wc.css'
import useData from './mixins/useData.js'
import Pagination from './components/Pagination.vue'
import ReportFilter from './components/Filter.vue'
import ReportTable from './components/Table.vue'
export default {
  name: 'ReportV2',
  components: {
    ReportFilter,
    ReportTable,
    Pagination,
  },
  mixins: [useData],
  props: {
    // 注入 service 对象
    currentId: {
      type: Number,
      required: true,
    },
    service: {
      type: Object,
      required: true,
    },
    reportHeight: {
      type: Number,
      required: false,
    },
    hasPage: {
      type: Boolean,
      required: false,
    },
  },
  data() {
    return {}
  },
  mounted() {
    injectWcCssIfNeeded(this.$el)
  },
  methods: {},
}
</script>

<style scoped>
.subject-description {
  line-height: 1.5;
  white-space: pre-wrap;
}
.blue-warning {
  margin-bottom: 10px;
  color: #10217d;
  background-color: #d7f1fd;
  border: none;
  border-left: 2px solid #509af8;
  border-radius: 2px;

  .el-alert__icon {
    color: #509af8;
  }
}
</style>

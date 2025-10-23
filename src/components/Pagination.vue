<script>
export default {
  name: 'Pagination',
  props: {
    total: {
      type: Number,
      required: true,
    },
    layout: {
      type: String,
      default: 'total, sizes, prev, pager, next, jumper',
    },
    background: {
      type: Boolean,
      default: true,
    },
    page: {
      type: Number,
      required: true,
    },
    hideOnSinglePage: {
      type: Boolean,
      default: true,
    },
    pageSizes: {
      type: Array,
      default: () => [20, 50, 100],
    },
    limit: {
      type: Number,
      required: true,
    },
  },
  emits: ['update:page', 'update:limit', 'pagination'],
  computed: {
    currentPage: {
      get() {
        return this.page
      },
      set(val) {
        this.$emit('update:page', val)
      },
    },
    pageSize: {
      get() {
        return this.limit
      },
      set(val) {
        this.$emit('update:limit', val)
      },
    },
  },
  methods: {
    handleSizeChange(val) {
      this.$emit('pagination', { page: this.currentPage, limit: val })
    },
    handleCurrentChange(val) {
      this.$emit('pagination', { page: val, limit: this.pageSize })
    },
  },
}
</script>

<template>
  <el-pagination
    v-model:current-page="currentPage"
    v-model:page-size="pageSize"
    class="pagination-box flex-end"
    :hide-on-single-page="hideOnSinglePage"
    :background="background"
    :layout="layout"
    :total="total"
    :page-sizes="pageSizes"
    v-bind="$attrs"
    @size-change="handleSizeChange"
    @current-change="handleCurrentChange"
  />
</template>

<style lang="scss" scoped>
.pagination-box {
  align-self: flex-end;
  padding-top: 10px;
}
</style>

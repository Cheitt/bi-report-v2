<template>
  <div class="report-v2">
    <el-button type="primary">按钮</el-button>
  </div>
</template>

<script>
import { injectWcCssIfNeeded } from './inject-wc.css'

export default {
  name: 'ReportV2',
  props: {},
  data() {
    return {}
  },
  mounted() {
    injectWcCssIfNeeded(this.$el)
  },
  methods: {},
}
</script>

<style scoped></style>

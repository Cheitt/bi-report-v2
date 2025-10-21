import Vue from 'vue'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import wrap from '@vue/web-component-wrapper'
import ReportV2 from './ReportV2.vue'

Vue.use(ElementUI)
const Custom = wrap(Vue, ReportV2)
window.customElements.define('bi-report-v2', Custom)

module.exports = {
  // 基础配置
  semi: false, // 不使用分号
  singleQuote: true, // 使用单引号
  trailingComma: 'es5', // 在 ES5 中有效的尾随逗号（对象、数组等）
  printWidth: 100, // 每行最大字符数
  tabWidth: 2, // 缩进空格数
  useTabs: false, // 使用空格而不是制表符

  // Vue 特定配置
  vueIndentScriptAndStyle: false, // 不缩进 Vue 文件中的 <script> 和 <style> 标签内容

  // 其他配置
  arrowParens: 'avoid', // 箭头函数参数只有一个时不使用括号
  bracketSpacing: true, // 对象字面量的括号之间打印空格
  endOfLine: 'lf', // 使用 \n 换行
  htmlWhitespaceSensitivity: 'ignore', // HTML 空格敏感性
  quoteProps: 'as-needed', // 只在需要时给对象属性加引号
}

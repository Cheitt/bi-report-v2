export const customSort = (a, b, prop, fieldFunction, defaultValue) => {
  const valueA = a[prop]
  const valueB = b[prop]

  // 检查是否为 defaultValue，如果是则特殊处理
  const isDefaultValueA = valueA === defaultValue
  const isDefaultValueB = valueB === defaultValue

  // 如果两个值都是 defaultValue，则相等
  if (isDefaultValueA && isDefaultValueB) {
    return 0
  }

  // 如果只有 valueA 是 defaultValue，放在开头（升序）或结尾（降序）
  if (isDefaultValueA) {
    return -1
  }

  // 如果只有 valueB 是 defaultValue，放在开头（升序）或结尾（降序）
  if (isDefaultValueB) {
    return 1
  }
  // 百分比排序
  if (fieldFunction === 'TORATE') {
    return parseFloat(valueA.replace('%', '')) - parseFloat(valueB.replace('%', ''))
  }

  // 时间跨度排序
  if (fieldFunction === 'TOTIMESPAN') {
    const parseTime = timeStr => {
      const units = { 天: 0, 时: 0, 分: 0, 秒: 0 }

      for (const unit of Object.keys(units)) {
        if (timeStr.includes(unit)) {
          const match = timeStr.match(new RegExp(`(\\d+)\\s*${unit}`))
          if (match) {
            units[unit] = parseInt(match[1])
          }
        }
      }

      return units
    }

    const timeA = parseTime(valueA)
    const timeB = parseTime(valueB)

    const compare = (a, b) => a - b
    return (
      compare(timeA.天, timeB.天) ||
      compare(timeA.时, timeB.时) ||
      compare(timeA.分, timeB.分) ||
      compare(timeA.秒, timeB.秒)
    )
  }

  // 字符串排序
  if (typeof valueA === 'string') {
    return valueA.localeCompare(valueB, 'zh-CN')
  }

  // 数字排序
  return valueA - valueB
}

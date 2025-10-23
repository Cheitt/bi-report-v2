import dayjs from 'dayjs'

export function getDefaultTime(defaultTimeText) {
  if (defaultTimeText == 'nearlyOneDay') {
    return [
      dayjs().startOf('day').format('YYYY-MM-DD HH:mm:ss'),
      dayjs().endOf('day').format('YYYY-MM-DD HH:mm:ss'),
    ]
  } else if (defaultTimeText == 'nearlyTwoDays') {
    return [
      dayjs().subtract(1, 'day').startOf('day').format('YYYY-MM-DD HH:mm:ss'),
      dayjs().endOf('day').format('YYYY-MM-DD HH:mm:ss'),
    ]
  } else if (defaultTimeText == 'nearlyThreeDays') {
    return [
      dayjs().subtract(2, 'day').startOf('day').format('YYYY-MM-DD HH:mm:ss'),
      dayjs().endOf('day').format('YYYY-MM-DD HH:mm:ss'),
    ]
  } else if (defaultTimeText == 'nearlyOneWeek') {
    return [
      dayjs().subtract(1, 'week').startOf('day').format('YYYY-MM-DD HH:mm:ss'),
      dayjs().endOf('day').format('YYYY-MM-DD HH:mm:ss'),
    ]
  } else if (defaultTimeText == 'nearlyOneMonth') {
    return [
      dayjs().startOf('month').format('YYYY-MM-DD HH:mm:ss'),
      dayjs().endOf('day').format('YYYY-MM-DD HH:mm:ss'),
    ]
  } else if (defaultTimeText == 'currentMonth') {
    return [
      dayjs().startOf('month').format('YYYY-MM-DD HH:mm:ss'),
      dayjs().endOf('day').format('YYYY-MM-DD HH:mm:ss'),
    ]
  } else if (defaultTimeText == 'nearlyThereMonth') {
    return [
      dayjs().subtract(2, 'month').startOf('month').format('YYYY-MM-DD HH:mm:ss'),
      dayjs().endOf('day').format('YYYY-MM-DD HH:mm:ss'),
    ]
  } else if (defaultTimeText == 'nearlyOneYear') {
    return [
      dayjs().startOf('month').subtract(11, 'month').format('YYYY-MM-DD HH:mm:ss'),
      dayjs().endOf('day').format('YYYY-MM-DD HH:mm:ss'),
    ]
  }
}

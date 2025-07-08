import request from '@/utils/request'

export function getList(params) {
  return request({
    url: '/device/getDeviceListByPage',
    method: 'post',
    params
  })
}

/*
 * @Author: azhao 2719649430@qq.com
 * @Date: 2026-12-02 18:03:21
 * @LastEditors: azhao 2719649430@qq.com
 * @LastEditTime: 2026-12-02 18:07:44
 * @FilePath: \AI-Chat\src\utils\request.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// src/utils/request.ts
// import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse, AxiosError } from 'axios'
import axios, { type AxiosInstance, type InternalAxiosRequestConfig, type AxiosResponse, type AxiosError } from 'axios'

const service: AxiosInstance = axios.create({
  baseURL: '/api',
//   baseURL: import.meta.env.VITE_API_BASE_URL as string,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json;charset=utf-8' }
})

// 请求拦截器
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 添加 Token
    const token = localStorage.getItem('token')
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error: AxiosError) => {
    console.error('Request Error:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse) => {
    const res = response.data

    // 假设后端返回格式为 { code: number, msg: string, data: any }
    if (res.code !== 200) {
      console.error(res.msg || 'Request Failed')
      // 处理 token 失效
      if (res.code === 401) {
        // ElMessageBox.confirm('Login expired, please login again', 'Confirm Logout', {
        //   confirmButtonText: 'Login Again',
        //   cancelButtonText: 'Cancel',
        //   type: 'warning'
        // }).then(() => {
        //   localStorage.removeItem('token')
        //   window.location.href = '/login'
        // })
      }
      return Promise.reject(new Error(res.msg || 'Error'))
    } else {
      return res
    }
  },
  (error: AxiosError) => {
    console.error('Response Error:', error)
    console.error(res.msg || 'Request Failed')
    return Promise.reject(error)
  }
)

export default service
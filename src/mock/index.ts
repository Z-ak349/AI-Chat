// mock/user.ts
import { MockMethod } from 'vite-plugin-mock'

export default [
  {
    url: '/api/user', // 拦截的请求 URL
    method: 'get',         // 请求方法
    response: () => {      // 返回数据的函数
      return {
        code: 200,
        data: {
          name: 'John Doe',
          age: 30,
        },
        message: 'success',
      }
    },
  },
] as MockMethod[]
import axios, { AxiosInstance } from 'axios'

class Http {
  instance: AxiosInstance //instance: AxiosInstance giúp TypeScript biết rõ các method (get, post,…).
  constructor() {
    this.instance = axios.create({
      baseURL: ' http://localhost:4000',
      timeout: 10000,
      headers: {
        'Content-type': 'application/json'
      }
    })
  }
}
const http = new Http().instance
export default http

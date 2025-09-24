import { useSearchParams } from 'react-router-dom'

export const useQueryString = () => {
  const [searchParams] = useSearchParams() // searchParams: URLSearchParams (đại diện cho ?a=1&b=2...)
  const searchParamsProject = Object.fromEntries([...searchParams])
  // [...searchParams] -> mảng các cặp [key, value], ví dụ: [['page','2'], ['sort','name']]
  // Object.fromEntries(...) -> { page: '2', sort: 'name' }
  return searchParamsProject
}

import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

export default function About() {
  const [showB, setShowB] = useState(false)

  return (
    <div>
      <TodosA />
      <button onClick={() => setShowB((s) => !s)}>{showB ? 'Unmount B' : 'Mount B'}</button>
      {showB && <TodosB />}
    </div>
  )
}

// Giả lập API (chậm 1.2s để bạn thấy trạng thái)
async function fetchTodos() {
  await new Promise((r) => setTimeout(r, 1200))
  return ['Buy milk', 'Do HW', 'Read book']
}

function TodosA() {
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos
  })

  console.log('[A]', { isLoading, isFetching, data })

  return (
    <div style={{ border: '1px solid #ccc', padding: 8, marginBottom: 8 }}>
      <h3>Component A</h3>
      <p>
        isLoading: {String(isLoading)} | isFetching: {String(isFetching)}
      </p>
      <ul>
        {data?.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  )
}

function TodosB() {
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['todos'], // <<-- CÙNG KEY với A
    queryFn: fetchTodos
  })

  console.log('[B]', { isLoading, isFetching, data })

  return (
    <div style={{ border: '1px solid #ccc', padding: 8 }}>
      <h3>Component B</h3>
      <p>
        isLoading: {String(isLoading)} | isFetching: {String(isFetching)}
      </p>
      <ul>
        {data?.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  )
}

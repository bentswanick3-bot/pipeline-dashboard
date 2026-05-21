import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import RepDetail from './pages/RepDetail'

export default function App() {
  const [data, setData] = useState(null)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard data={data} onDataLoad={setData} />} />
        <Route path="/rep/:name" element={<RepDetail data={data} />} />
      </Routes>
    </BrowserRouter>
  )
}

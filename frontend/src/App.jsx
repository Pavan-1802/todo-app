import { BrowserRouter, Routes, Route, Navigate } from "react-router"
import TaskList from "./pages/TaskList"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/1" replace />} />
        <Route path="/:page" element={<TaskList />} />
      </Routes>
    </BrowserRouter>
  )
}
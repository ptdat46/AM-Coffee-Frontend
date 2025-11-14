import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Homepage from './pages/homepage.jsx'
import AboutUs from './pages/AboutUs.jsx'
import Login from './pages/Login.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import ManagerLogin from './pages/ManagerLogin.jsx'
import EditorLogin from './pages/EditorLogin.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import Analytics from './components/Admin/Analytics.jsx'
import Employees from './components/Admin/Employees.jsx'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/login" element={<Login />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />}>
        </Route>
        <Route path="/manager/login" element={<ManagerLogin />} />
        <Route path="/editor/login" element={<EditorLogin />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Homepage from './pages/homepage.jsx'
import AboutUs from './pages/AboutUs.jsx'
import Login from './pages/Login.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import ManagerLogin from './pages/ManagerLogin.jsx'
import ManagerDashboard from './pages/ManagerDashboard.jsx';
import EditorLogin from './pages/EditorLogin.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import Analytics from './components/Admin/Analytics.jsx'
import Employees from './components/Admin/Employees.jsx'
import EditorDashboard from './pages/EditorDashboard.jsx'
import Products from './pages/Products.jsx'
import News from './pages/News.jsx'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/products" element={<Products />} />
        <Route path="/news" element={<News />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />}></Route>
        <Route path="/manager/login" element={<ManagerLogin />} />
        <Route path="/manager/dashboard" element={<ManagerDashboard />} />
        <Route path="/editor/login" element={<EditorLogin />} />
        <Route path="/editor/dashboard" element={<EditorDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

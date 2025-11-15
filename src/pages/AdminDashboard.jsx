import { useEffect, useState } from 'react';
import AdminSidebar from '../components/Admin/AdminSidebar.jsx';
import Analytics from '../components/Admin/Analytics';
import Employees from '../components/Admin/Employees';
import Products from '../components/Admin/Products';
import { Toaster } from 'react-hot-toast';
import Cookies from 'js-cookie';

export default function App() {
  const [current, setCurrent] = useState('analytics');
  const isAdmin = Cookies.get('authRole') === 'admin';
  if (!isAdmin) {
    useEffect(() => {
      setTimeout(() => {
        window.location.href = '/';
      }, 3000);
    }, []);
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Access denied. You do not have permission to view this page. Auto redirect to homepage in 3 seconds...</p>
      </div>
    );
  }
  return (
    <div className="flex min-h-screen bg-[#f3f1e7]">
      <AdminSidebar current={current} onNav={setCurrent} />
      <main className="flex-1">
        <Toaster />
        {current === 'analytics' && <Analytics />}
        {current === 'employees' && <Employees />}
        {current === 'products' && <Products />}
      </main>
    </div>
  );
}

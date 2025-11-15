import { useEffect, useState } from 'react';
import ManagerSidebar from '../components/Manager/ManagerSidebar.jsx';
import PostsList from '../components/Manager/PostsList';
import { Toaster } from 'react-hot-toast';
import Cookies from 'js-cookie';

export default function ManagerDashboard() {
  const [current, setCurrent] = useState('posts');
  const isManager = Cookies.get('authRole') === 'manager';
  
  if (!isManager) {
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
      <ManagerSidebar current={current} onNav={setCurrent} />
      <main className="flex-1">
        <Toaster />
        {current === 'posts' && <PostsList />}
      </main>
    </div>
  );
}

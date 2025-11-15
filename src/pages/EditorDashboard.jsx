import { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Cookies from 'js-cookie';
import EditorSidebar from '../components/Editor/EditorSidebar.jsx';
import EditorPostsList from '../components/Editor/EditorPostsList.jsx';
import EditorPostForm from '../components/Editor/EditorPostForm.jsx';

export default function EditorDashboard() {
  const [current, setCurrent] = useState('posts-list');
  const [refreshKey, setRefreshKey] = useState(0);
  const isEditor = Cookies.get('authRole') === 'editor';

  useEffect(() => {
    if (!isEditor) {
      setTimeout(() => {
        window.location.href = '/';
      }, 3000);
    }
  }, [isEditor]);

  if (!isEditor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Access denied. You do not have permission to view this page. Auto redirect to homepage in 3 seconds...</p>
      </div>
    );
  }

  const handlePostCreated = () => {
    setRefreshKey(prev => prev + 1);
    setCurrent('posts-list');
  };

  const renderContent = () => {
    switch (current) {
      case 'posts-list':
        return <EditorPostsList refreshTrigger={refreshKey} />;
      case 'create-post':
        return <EditorPostForm onPostCreated={handlePostCreated} />;
      default:
        return <EditorPostsList refreshTrigger={refreshKey} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f3f1e7]">
      <EditorSidebar current={current} onNav={setCurrent} />
      <main className="flex-1 p-8">
        <Toaster />
        <h1 className="text-3xl font-bold text-[#1e3932] mb-6">Dashboard Editor</h1>
        <div className="bg-white rounded-lg shadow p-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
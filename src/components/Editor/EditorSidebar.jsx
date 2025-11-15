import { FaFileAlt, FaPlus } from 'react-icons/fa';
import Cookies from 'js-cookie';

const menu = [
  { key: 'posts-list', label: 'Danh sách bài viết', icon: <FaFileAlt size={22} /> },
  { key: 'create-post', label: 'Tạo bài viết mới', icon: <FaPlus size={22} /> },
];

export default function EditorSidebar({ current, onNav }) {
  const handleLogout = () => {
    Cookies.remove('authToken');
    Cookies.remove('authRole');
    Cookies.remove('email');
    Cookies.remove('name');
    window.location.href = '/';
  }
  return (
    <aside className="w-60 bg-[#1e3932] text-[#f3f1e7] min-h-screen pt-8 flex flex-col gap-2 shadow-lg">
      <p className='text-2xl font-bold text-center'>Trang Editor</p>
      {menu.map(m => (
        <button
          key={m.key}
          className={`flex items-center gap-3 px-4 py-3 hover:bg-[#274d3c] rounded-lg font-medium transition focus:outline-none ${current === m.key ? 'bg-[#274d3c]' : ''}`}
          onClick={() => onNav(m.key)}
        >
          {m.icon}
          <span>{m.label}</span>
        </button>
      ))}
      <div className="mt-auto p-4">
        <button onClick={handleLogout} className="w-full bg-[#f3f1e7] text-[#1e3932] font-semibold py-2 rounded hover:bg-white transition">
          Đăng xuất
        </button>
      </div>
    </aside>
  );
}

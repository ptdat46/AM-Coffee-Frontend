import React, { useEffect, useState } from 'react';
import { managerApi } from '../../utils/api';
import { FaSync, FaEye, FaEdit } from 'react-icons/fa';
import toast from 'react-hot-toast';
import PostDetailModal from './PostDetailModal.jsx';
import StatsUpdateModal from './StatsUpdateModal.jsx';

export default function PostsList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [statsModalPost, setStatsModalPost] = useState(null);

  const fetchPosts = async () => {
    setLoading(true);
    const res = await managerApi.getPosts();
    if (res.success) {
      const list = Array.isArray(res.data.posts) ? res.data.posts : [];
      setPosts(list);
    } else {
      toast.error(res.error || 'Không tải được danh sách bài viết');
    }
    setLoading(false);
  };

  useEffect(() => { fetchPosts(); }, []);

  const handleStatusUpdated = (id, status) => {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, status } : p));
    setSelectedPost(prev => prev ? { ...prev, status } : prev);
  };

  const handleStatsUpdated = (id, likes, views) => {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, likes, views } : p));
  };

  const handleViewDetail = async (post) => {
    setDetailLoading(true);
    try {
      const res = await managerApi.getPostDetail(post.id);
      if (res.success) {
        setSelectedPost(res.data.post);
      } else {
        toast.error(res.error || 'Không thể tải chi tiết bài viết');
      }
    } catch (error) {
      toast.error('Lỗi khi tải chi tiết bài viết');
    }
    setDetailLoading(false);
  };

  if (loading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center h-96">
        <h1 className="text-2xl font-bold text-[#1e3932] mb-8">Danh sách bài viết</h1>
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-[#1e3932] border-t-transparent" />
        <div className="mt-4 text-[#1e3932] font-medium">Đang tải dữ liệu...</div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex items-center mb-6">
        <h1 className="text-2xl font-bold text-[#1e3932]">Danh sách bài viết</h1>
        <button
          type="button"
          className="ml-2 p-2 rounded-full bg-[#1e3932] text-white hover:bg-[#274d3c]"
          onClick={fetchPosts}
          aria-label="Tải lại"
        >
          <FaSync />
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full bg-[#f3f1e7] rounded shadow mb-6 text-[#1e3932]">
          <thead>
            <tr className="bg-[#edead8]">
              <th className="px-4 py-2 text-center">Tiêu đề</th>
              <th className="px-4 py-2 text-center">Sản phẩm</th>
              <th className="px-4 py-2 text-center">Tác giả</th>
              <th className="px-4 py-2 text-center">Ngày tạo</th>
              <th className="px-4 py-2 text-center">Cập nhật</th>
              <th className="px-4 py-2 text-center">Trạng thái</th>
              <th className="px-4 py-2 text-center">Likes</th>
              <th className="px-4 py-2 text-center">Views</th>
              <th className="px-4 py-2 text-center">Facebook</th>
              <th className="px-4 py-2 text-center">Chi tiết</th>
            </tr>
          </thead>
          <tbody>
            {posts.map(p => (
              <tr key={p.id} className="border-b">
                <td className="px-4 py-2 text-center font-medium max-w-xs truncate" title={p.title}>{p.title}</td>
                <td className="px-4 py-2 text-center">{p.product_name || '-'}</td>
                <td className="px-4 py-2 text-center">{p.author || '-'}</td>
                <td className="px-4 py-2 text-center text-sm">{p.created_at}</td>
                <td className="px-4 py-2 text-center text-sm">{p.updated_at}</td>
                <td className="px-4 py-2 text-center">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${p.status === 'posted' ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'}`}>{p.status}</span>
                </td>
                <td className="px-4 py-2 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <span className="font-semibold">{p.likes ?? 0}</span>
                    <button
                      className="p-1 rounded hover:bg-[#edead8] text-[#1e3932]"
                      onClick={() => setStatsModalPost(p)}
                      title="Cập nhật thống kê"
                    >
                      <FaEdit />
                    </button>
                  </div>
                </td>
                <td className="px-4 py-2 text-center font-semibold">{p.views ?? 0}</td>
                <td className="px-4 py-2 text-center">
                  {p.facebook_url ? (
                    <a
                      href={p.facebook_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 underline text-sm"
                    >
                      Xem FB
                    </a>
                  ) : (
                    <span className="text-gray-400 text-sm">-</span>
                  )}
                </td>
                <td className="px-4 py-2 text-center">
                  <button
                    className="p-2 rounded hover:bg-[#edead8] disabled:opacity-50"
                    onClick={() => handleViewDetail(p)}
                    disabled={detailLoading}
                  >
                    {detailLoading ? <div className="animate-spin rounded-full h-4 w-4 border-2 border-[#1e3932] border-t-transparent" /> : <FaEye />}
                  </button>
                </td>
              </tr>
            ))}
            {!posts.length && (
              <tr><td colSpan="10" className="py-6 text-center">Không có bài viết</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <PostDetailModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
        onStatusUpdated={handleStatusUpdated}
      />
      <StatsUpdateModal
        post={statsModalPost}
        onClose={() => setStatsModalPost(null)}
        onStatsUpdated={handleStatsUpdated}
      />
    </div>
  );
}

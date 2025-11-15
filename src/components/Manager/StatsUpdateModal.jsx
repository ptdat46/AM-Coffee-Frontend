import React, { useState } from 'react';
import { FaTimes, FaSpinner } from 'react-icons/fa';
import { managerApi } from '../../utils/api';
import toast from 'react-hot-toast';

export default function StatsUpdateModal({ post, onClose, onStatsUpdated }) {
  const [likes, setLikes] = useState(post?.likes ?? 0);
  const [views, setViews] = useState(post?.views ?? 0);
  const [loading, setLoading] = useState(false);

  if (!post) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (likes < 0 || views < 0) {
      toast.error('Likes và Views phải là số không âm');
      return;
    }

    setLoading(true);
    try {
      const res = await managerApi.updatePostStats(post.id, likes, views);
      if (res.success) {
        toast.success('Cập nhật thống kê thành công');
        onStatsUpdated(post.id, likes, views);
        onClose();
      } else {
        toast.error(res.error || 'Không thể cập nhật thống kê');
      }
    } catch (error) {
      toast.error('Lỗi khi cập nhật thống kê');
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#f3f1e7] rounded-lg shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between border-b border-[#d4d0c1] px-6 py-4">
          <h2 className="text-xl font-bold text-[#1e3932]">Cập nhật thống kê</h2>
          <button
            onClick={onClose}
            className="text-[#1e3932] hover:text-[#274d3c] text-2xl"
            disabled={loading}
          >
            <FaTimes />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-4">
            <label className="block text-sm font-semibold text-[#1e3932] mb-2">
              Bài viết
            </label>
            <div className="p-3 bg-[#edead8] rounded text-[#1e3932] font-medium">
              {post.title}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold text-[#1e3932] mb-2">
              Likes
            </label>
            <input
              type="number"
              min="0"
              value={likes}
              onChange={(e) => setLikes(Number(e.target.value))}
              className="w-full px-4 py-2 border border-[#d4d0c1] rounded focus:outline-none focus:ring-2 focus:ring-[#1e3932] bg-white text-[#1e3932]"
              disabled={loading}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-[#1e3932] mb-2">
              Views
            </label>
            <input
              type="number"
              min="0"
              value={views}
              onChange={(e) => setViews(Number(e.target.value))}
              className="w-full px-4 py-2 border border-[#d4d0c1] rounded focus:outline-none focus:ring-2 focus:ring-[#1e3932] bg-white text-[#1e3932]"
              disabled={loading}
              required
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 font-semibold disabled:opacity-50"
              disabled={loading}
            >
              Hủy
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-[#1e3932] text-white rounded hover:bg-[#274d3c] font-semibold disabled:opacity-50 flex items-center justify-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Đang lưu...
                </>
              ) : (
                'Lưu'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { managerApi } from '../../utils/api';
import toast from 'react-hot-toast';
import { FaSpinner } from 'react-icons/fa';

export default function PostDetailModal({ post, onClose, onStatusUpdated }) {
  const [isApproving, setIsApproving] = useState(false);
  
  if (!post) return null;

  const handleApprove = async () => {
    if (isApproving) return;
    
    setIsApproving(true);
    try {
      const res = await managerApi.updateStatusPost(post.id, 'posted');
      if (res.success) {
        if (res.data.facebook_posted) {
          toast.success('Duyệt bài viết và đăng Facebook thành công!');
        } else {
          toast.success('Duyệt bài viết thành công');
          if (res.data.facebook_error) {
            toast.error(`Lỗi đăng Facebook: ${res.data.facebook_error}`);
          }
        }
        onStatusUpdated(post.id, 'posted');
        onClose();
      } else {
        toast.error(res.error || 'Duyệt bài viết thất bại');
      }
    } catch (error) {
      toast.error('Có lỗi xảy ra khi duyệt bài viết');
    } finally {
      setIsApproving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-[#f3f1e7] w-full max-w-xl rounded-xl shadow-xl border border-[#edead8] p-6">
        <h2 className="text-xl font-semibold text-[#1e3932] mb-4">Chi tiết bài viết</h2>
        <div className="space-y-3 text-sm text-[#1e3932] max-h-[60vh] overflow-y-auto">
          <div><span className="font-medium">Tiêu đề:</span> {post.title}</div>
          <div><span className="font-medium">Sản phẩm:</span> {post.product?.name || '-'}</div>
          {post.product?.image_url && (
            <div className="mt-2">
              <img
                src={post.product.image_url}
                alt={post.product.name || 'Product image'}
                className="w-full h-56 object-cover rounded-md border border-[#d7d3c6]"
              />
            </div>
          )}
          <div><span className="font-medium">Tác giả:</span> {post.author || '-'}</div>
          <div><span className="font-medium">Trạng thái:</span> {post.status}</div>
          <div><span className="font-medium">Ngày tạo:</span> {post.created_at}</div>
          <div><span className="font-medium">Cập nhật:</span> {post.updated_at}</div>
          <div>
            <span className="font-medium">Nội dung:</span>
            <div className="mt-1 whitespace-pre-wrap leading-relaxed border border-[#d7d3c6] bg-white rounded p-3 text-sm">
              {post.content}
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md bg-gray-200 text-[#1e3932] hover:bg-gray-300"
            disabled={isApproving}
          >Đóng</button>
          {post.status !== 'posted' && (
            <button
              onClick={handleApprove}
              disabled={isApproving}
              className={`px-4 py-2 rounded-md flex items-center gap-2 transition-colors ${
                isApproving 
                  ? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
                  : 'bg-[#1e3932] text-[#f3f1e7] hover:bg-[#274d3c]'
              }`}
            >
              {isApproving && <FaSpinner className="animate-spin" />}
              {isApproving ? 'Đang duyệt...' : 'Duyệt bài viết'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

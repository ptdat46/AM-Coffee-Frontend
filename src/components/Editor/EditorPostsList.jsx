import { useState, useEffect } from 'react';
import { editorApi } from '../../utils/api';

export default function EditorPostsList({ refreshTrigger }) {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPosts();
    }, [refreshTrigger]);

    const fetchPosts = async () => {
        try {
            setLoading(true);
            const response = await editorApi.getAllMyPosts();
            if (response.success && response.data) {
                setPosts(response.data);
            }
        } catch (error) {
            console.error('Error fetching posts:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadgeColor = (status) => {
        switch (status) {
            case 'posted':
                return 'bg-green-100 text-green-800';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'rejected':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusText = (status) => {
        const statusMap = {
            'posted': 'Đã đăng',
            'pending': 'Chờ duyệt',
            'rejected': 'Bị từ chối'
        };
        return statusMap[status] || status;
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center py-12">
                <p className="text-gray-600">Đang tải bài viết...</p>
            </div>
        );
    }

    if (posts.length === 0) {
        return (
            <div className="flex justify-center items-center py-12">
                <p className="text-gray-600">Bạn chưa có bài viết nào</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {posts.map((post) => (
                <div key={post.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                            <h3 className="text-lg font-bold text-green-900 mb-2">{post.title}</h3>
                            <p className="text-gray-600 text-sm mb-3 line-clamp-2">{post.content}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap ml-4 ${getStatusBadgeColor(post.status)}`}>
                            {getStatusText(post.status)}
                        </span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                        <div>
                            <p className="text-gray-500">Sản phẩm</p>
                            <p className="font-semibold text-gray-800">{post.product?.name || 'N/A'}</p>
                        </div>
                        <div>
                            <p className="text-gray-500">Tác giả</p>
                            <p className="font-semibold text-gray-800">{post.author_id}</p>
                        </div>
                        <div>
                            <p className="text-gray-500">Ngày tạo</p>
                            <p className="font-semibold text-gray-800">{new Date(post.created_at).toLocaleDateString('vi-VN')}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

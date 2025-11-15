import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import toast from 'react-hot-toast';
import Cookies from 'js-cookie';
import { FaUser, FaClock, FaPaperPlane } from 'react-icons/fa';

const Feedback = () => {
    const [feedbacks, setFeedbacks] = useState([]);
    const [newFeedback, setNewFeedback] = useState('');
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        // Kiểm tra authentication
        const token = localStorage.getItem('token');
        setIsAuthenticated(!!token);
        
        // Load feedbacks
        loadFeedbacks(1);
    }, []);

    const loadFeedbacks = async (page = 1) => {
        setLoading(true);
        try {
            const response = await api.get(`/feedbacks?page=${page}&per_page=5`);
            if (response.success) {
                setFeedbacks(response.data.data);
                setCurrentPage(response.data.current_page);
                setTotalPages(response.data.last_page);
            }
        } catch (error) {
            toast.error('Không thể tải danh sách feedback');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmitFeedback = async (e) => {
        e.preventDefault();
        if (!newFeedback.trim()) {
            toast.error('Vui lòng nhập nội dung feedback');
            return;
        }

        setSubmitting(true);
        try {
            const response = await api.post('/feedbacks', {
                content: newFeedback.trim()
            });

            if (response.success) {
                toast.success(response.data.message);
                setNewFeedback('');
                // Reload feedbacks để hiển thị feedback mới
                loadFeedbacks(1);
            } else {
                toast.error(response.data.message || 'Có lỗi xảy ra');
            }
        } catch (error) {
            toast.error('Không thể gửi feedback');
        } finally {
            setSubmitting(false);
        }
    };

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            loadFeedbacks(page);
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('vi-VN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <section className="py-16 bg-gradient-to-br from-amber-50 to-orange-100">
            <div className="container mx-auto px-4 max-w-4xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-brown-800 mb-4">
                        Góc Chia Sẻ Khách Hàng
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Chia sẻ trải nghiệm và góp ý của bạn về AM Coffee
                    </p>
                </div>

                {/* Feedback Form - Chỉ hiện khi đã đăng nhập */}
                {isAuthenticated && (
                    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
                        <h3 className="text-xl font-semibold text-brown-800 mb-4">
                            Gửi Feedback Của Bạn
                        </h3>
                        <form onSubmit={handleSubmitFeedback} className="space-y-4">
                            <div>
                                <textarea
                                    value={newFeedback}
                                    onChange={(e) => setNewFeedback(e.target.value)}
                                    placeholder="Chia sẻ trải nghiệm của bạn về AM Coffee..."
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 resize-none"
                                    rows="4"
                                    maxLength="1000"
                                />
                                <div className="text-sm text-gray-500 mt-1">
                                    {newFeedback.length}/1000 ký tự
                                </div>
                            </div>
                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    disabled={submitting || !newFeedback.trim()}
                                    className="bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors duration-300"
                                >
                                    <FaPaperPlane size={16} />
                                    {submitting ? 'Đang gửi...' : 'Gửi Feedback'}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Login Prompt - Chỉ hiện khi chưa đăng nhập */}
                {!isAuthenticated && (
                    <div className="bg-amber-100 border border-amber-300 rounded-2xl p-6 mb-8 text-center">
                        <p className="text-amber-800 text-lg mb-4">
                            Đăng nhập để chia sẻ feedback của bạn
                        </p>
                        <a 
                            href="/login"
                            className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-300"
                        >
                            Đăng nhập ngay
                        </a>
                    </div>
                )}

                {/* Feedback List */}
                <div className="space-y-6">
                    <h3 className="text-2xl font-semibold text-brown-800 mb-6">
                        Feedback Từ Khách Hàng
                    </h3>
                    
                    {loading ? (
                        <div className="text-center py-8">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto"></div>
                            <p className="text-gray-600 mt-4">Đang tải feedback...</p>
                        </div>
                    ) : feedbacks.length > 0 ? (
                        <>
                            {feedbacks.map((feedback) => (
                                <div key={feedback.id} className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                                            <FaUser className="text-amber-600" size={20} />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <h4 className="font-semibold text-brown-800">
                                                    {feedback.user?.name || 'Khách hàng'}
                                                </h4>
                                                <div className="flex items-center gap-1 text-gray-500 text-sm">
                                                    <FaClock size={12} />
                                                    <span>{formatDate(feedback.created_at)}</span>
                                                </div>
                                            </div>
                                            <p className="text-gray-700 leading-relaxed">
                                                {feedback.content}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="flex justify-center mt-8">
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => handlePageChange(currentPage - 1)}
                                            disabled={currentPage === 1}
                                            className="px-3 py-2 rounded-lg bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors duration-300"
                                        >
                                            Trước
                                        </button>
                                        
                                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                            let page;
                                            if (totalPages <= 5) {
                                                page = i + 1;
                                            } else if (currentPage <= 3) {
                                                page = i + 1;
                                            } else if (currentPage >= totalPages - 2) {
                                                page = totalPages - 4 + i;
                                            } else {
                                                page = currentPage - 2 + i;
                                            }
                                            
                                            return (
                                                <button
                                                    key={page}
                                                    onClick={() => handlePageChange(page)}
                                                    className={`px-3 py-2 rounded-lg transition-colors duration-300 ${
                                                        currentPage === page
                                                            ? 'bg-amber-600 text-white'
                                                            : 'bg-white border border-gray-300 text-gray-700 hover:bg-amber-50'
                                                    }`}
                                                >
                                                    {page}
                                                </button>
                                            );
                                        })}
                                        
                                        <button
                                            onClick={() => handlePageChange(currentPage + 1)}
                                            disabled={currentPage === totalPages}
                                            className="px-3 py-2 rounded-lg bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors duration-300"
                                        >
                                            Sau
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-center py-12 bg-white rounded-2xl shadow-md">
                            <div className="text-gray-400 mb-4">
                                <FaUser size={48} className="mx-auto" />
                            </div>
                            <p className="text-gray-600 text-lg">
                                Chưa có feedback nào. Hãy là người đầu tiên chia sẻ trải nghiệm!
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Feedback;
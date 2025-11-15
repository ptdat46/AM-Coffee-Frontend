import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import toast from 'react-hot-toast';
import Header from '../components/Header';
import { FaCalendar, FaStore, FaImage } from 'react-icons/fa';

const News = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPosts();
    }, []);

    const loadPosts = async () => {
        setLoading(true);
        try {
            const response = await api.get('/posts');
            if (response.success) {
                setPosts(response.data);
            } else {
                toast.error('Không thể tải danh sách bài viết');
            }
        } catch (error) {
            toast.error('Có lỗi xảy ra khi tải bài viết');
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('vi-VN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const formatPrice = (price) => {
        return price?.toLocaleString('vi-VN');
    };

    return (
        <div className="min-h-screen bg-[#f5efe6] flex flex-col">
            <Header />
            
            <div className="flex-1">
                {/* Hero Section */}
                <div className="bg-gradient-to-r from-green-700 to-green-900 text-white py-16 px-4">
                    <div className="container mx-auto max-w-6xl text-center">
                        <h1 className="text-5xl font-bold mb-4">Thông tin khuyến mãi mới nhất</h1>
                        <p className="text-xl opacity-90">
                            Khám phá những bài viết mới nhất từ AM Coffee
                        </p>
                    </div>
                </div>

                {/* Posts List */}
                <div className="container mx-auto max-w-6xl px-4 py-12">
                    {loading ? (
                        <div className="text-center py-20">
                            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-800 mx-auto"></div>
                            <p className="text-gray-600 mt-6 text-lg">Đang tải bài viết...</p>
                        </div>
                    ) : posts.length > 0 ? (
                        <div className="space-y-16">
                            {posts.map((post, index) => {
                                const isEven = index % 2 === 0;
                                const product = post.product;

                                return (
                                    <div key={post.id} className="group">
                                        <div className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}>
                                            {/* Image Section */}
                                            <div className="flex-1">
                                                {product && product.image_url ? (
                                                    <div className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
                                                        <img
                                                            src={product.image_url}
                                                            alt={product.name}
                                                            className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                                                        />
                                                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                                                    </div>
                                                ) : (
                                                    <div className="bg-gray-200 rounded-2xl shadow-xl h-80 flex items-center justify-center">
                                                        <FaImage className="text-gray-400 text-6xl" />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Content Section */}
                                            <div className="flex-1">
                                                <div className="bg-white rounded-2xl shadow-lg p-8 h-full flex flex-col justify-between">
                                                    {/* Meta Information */}
                                                    <div className="flex flex-wrap gap-4 mb-6">
                                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                                            <FaCalendar className="text-green-700" size={14} />
                                                            <span>{formatDate(post.created_at)}</span>
                                                        </div>
                                                        {post.store && (
                                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                                <FaStore className="text-amber-700" size={14} />
                                                                <span>{post.store.name}</span>
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* Title */}
                                                    <h2 className="text-3xl font-bold text-green-800 mb-4 line-clamp-3 group-hover:text-green-700 transition-colors">
                                                        {post.title}
                                                    </h2>

                                                    {/* Description */}
                                                    <p className="text-gray-700 text-lg mb-6 leading-relaxed line-clamp-4">
                                                        {post.content}
                                                    </p>

                                                    {/* Product Info */}
                                                    {product && (
                                                        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 mb-6 border-2 border-amber-200">
                                                            <h3 className="font-semibold text-green-800 mb-2">Sản phẩm nổi bật:</h3>
                                                            <p className="text-gray-700 font-medium mb-3">{product.name}</p>
                                                            <div className="flex items-center">
                                                                <span className="text-2xl font-bold text-green-800">
                                                                    {formatPrice(product.price)}đ
                                                                </span>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {/* Action Button */}
                                                    {post.facebook_post_id && (
                                                        <div className="flex">
                                                            <a
                                                                href={`https://facebook.com/${post.facebook_post_id}`}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300 text-center"
                                                            >
                                                                Facebook
                                                            </a>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
                            <FaImage className="text-gray-400 text-6xl mx-auto mb-4" />
                            <p className="text-gray-600 text-xl">Chưa có bài viết nào được công bố</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white mt-auto py-3 text-center text-green-700 border-t">
                <p>© {new Date().getFullYear()} AM Coffee Vietnam. Tôn vinh cà phê và kết nối mọi người.</p>
            </footer>
        </div>
    );
};

export default News;

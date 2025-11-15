import { useState, useEffect } from 'react';
import { api } from '../utils/api';
import Header from '../components/Header.jsx';

export default function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState('newest'); // 'newest', 'price-low', 'price-high', 'name'
    const [dataFetched, setDataFetched] = useState(false);

    useEffect(() => {
        if (dataFetched) return;

        const fetchAllProducts = async () => {
            try {
                const response = await api.get('/products');
                if (response.success && response.data) {
                    setProducts(response.data);
                }
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
                setDataFetched(true);
            }
        };

        fetchAllProducts();
    }, [dataFetched]);

    const getSortedProducts = () => {
        let sorted = [...products];
        
        switch (sortBy) {
            case 'newest':
                sorted.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
                break;
            case 'price-low':
                sorted.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                sorted.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                sorted.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
                break;
            default:
                break;
        }
        
        return sorted;
    };

    const sortedProducts = getSortedProducts();

    return (
        <div className="bg-[#eae1d3] min-h-screen w-full flex flex-col">
            {/* Header */}
            <Header />

            {/* Page Header */}
            <section className="bg-[#f8f5ee] py-8 border-b">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-4xl font-extrabold text-green-900 mb-2">Danh Sách Sản Phẩm</h1>
                    <p className="text-green-700 text-lg">Khám phá toàn bộ bộ sưu tập cà phê và đồ uống của AM Coffee</p>
                </div>
            </section>

            {/* Products Section */}
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4">
                    {/* Sorting and Filter Bar */}
                    <div className="mb-8 flex justify-between items-center bg-white p-4 rounded-lg shadow">
                        <p className="text-gray-700 font-medium">
                            Hiển thị {sortedProducts.length} sản phẩm
                        </p>
                        <div className="flex items-center gap-3">
                            <label className="text-gray-700 font-medium">Sắp xếp:</label>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 bg-white"
                            >
                                <option value="newest">Mới nhất</option>
                                <option value="price-low">Giá: Thấp → Cao</option>
                                <option value="price-high">Giá: Cao → Thấp</option>
                                <option value="name">Tên A-Z</option>
                            </select>
                        </div>
                    </div>

                    {/* Products Grid */}
                    {loading ? (
                        <div className="flex justify-center items-center py-20">
                            <p className="text-xl text-gray-600">Đang tải sản phẩm...</p>
                        </div>
                    ) : sortedProducts.length === 0 ? (
                        <div className="flex justify-center items-center py-20">
                            <p className="text-xl text-gray-600">Không có sản phẩm nào</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {sortedProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col"
                                >
                                    {/* Product Image */}
                                    <div className="relative overflow-hidden bg-gray-200 h-64">
                                        <img
                                            src={product.image_url}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                        <div className="absolute top-2 right-2 bg-yellow-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                            {product.price?.toLocaleString('vi-VN')}đ
                                        </div>
                                    </div>

                                    {/* Product Info */}
                                    <div className="p-4 grow flex flex-col">
                                        <h3 className="text-lg font-bold text-green-900 mb-2 line-clamp-2 group-hover:text-green-700 transition-colors">
                                            {product.name}
                                        </h3>
                                        <p className="text-gray-600 text-sm mb-3 line-clamp-2 grow">
                                            {product.description || 'Không có mô tả'}
                                        </p>
                                        <div className="mt-auto">
                                            <p className="text-gray-500 text-xs mb-3">
                                                Ngày thêm: {new Date(product.created_at).toLocaleDateString('vi-VN')}
                                            </p>
                                            <button className="w-full bg-green-600 text-white font-semibold py-2 rounded-lg hover:bg-green-700 transition-colors">
                                                Chi Tiết
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white mt-auto py-6 text-center text-green-700 border-t">
                <p>© {new Date().getFullYear()} AM Coffee Vietnam. Tôn vinh cà phê và kết nối mọi người.</p>
            </footer>
        </div>
    );
}

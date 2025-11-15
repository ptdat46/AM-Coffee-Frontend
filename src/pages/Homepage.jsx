import { FaStar, FaCoffee, FaMapMarkerAlt } from "react-icons/fa";
import banner from '../assets/starbucks-banner.jpg';
import { useState, useEffect } from 'react';
import { api } from '../utils/api';

import Header from '../components/Header.jsx';
import Feedback from '../components/Feedback.jsx';

export default function Homepage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [dataFetched, setDataFetched] = useState(false);

    useEffect(() => {
        if (dataFetched) return;

        const fetchLatestProducts = async () => {
            try {
                const response = await api.get('/products');
                if (response.success && response.data) {
                    // Sort by created_at descending and take first 4
                    const sortedProducts = response.data
                        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
                        .slice(0, 4);
                    setProducts(sortedProducts);
                }
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
                setDataFetched(true);
            }
        };

        fetchLatestProducts();
    }, [dataFetched]);

    return (
        <div className="bg-[#eae1d3] min-h-screen w-full flex flex-col">
            {/* Header */}
            <Header />

            {/* Banner */}
            <div className="flex flex-col-reverse md:flex-row items-center bg-[#f8f5ee]">
                <div className="flex-1 px-8 py-10">
                    <h1 className="text-[2.3rem] md:text-[2.7rem] font-extrabold tracking-tight text-green-900 mb-3">
                        AM COFFEE
                    </h1>
                    <p className="text-green-900 text-lg max-w-xl mb-6">
                        Được hình thành từ nhiều năm kinh nghiệm,
                        AM Coffee tiên phong trong nghiên cứu và phát triển các dòng sản phẩm cà phê chất lượng ở Việt Nam,
                        định hình chuỗi cà phê tích hợp đa dạng tiện ích nhưng vẫn gần gũi truyền thống.
                    </p>
                </div>
                <div className="flex-1 flex justify-end items-center h-full px-8 py-10 mr-4">
                    <img
                        src={banner}
                        alt="AM Coffee Coffee"
                        className="max-w-full md:max-w-[520px] w-full h-[180px] md:h-[220px] object-cover rounded-xl shadow-lg"
                        style={{minWidth: '320px'}}
                    />
                </div>
            </div>

            {/* Section giới thiệu */}
            <section className="max-w-5xl mx-auto py-14 px-6 text-center">
                <h2 className="text-2xl font-bold text-green-900 mb-4">Không gian kết nối và sẻ chia</h2>
                <p className="text-green-700 mb-7 max-w-2xl mx-auto text-lg">
                    Tại AM Coffee, chúng tôi tôn vinh và lan tỏa văn hóa cà phê Việt thông qua không gian truyền cảm hứng, hiện đại và thân thiện – nơi mọi người kết nối, cùng sẻ chia những câu chuyện bên ly cà phê chuẩn vị.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
                        <FaStar className="text-green-700 text-2xl mb-2" />
                        <h3 className="text-green-900 font-bold text-lg mb-2">Chất lượng vượt trội</h3>
                        <p className="text-green-800 text-base">Chọn lựa và rang xay cà phê tỉ mỉ, mang đến trải nghiệm vị giác tròn đầy và đậm đà bản sắc.</p>
                    </div>
                    <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
                        <FaCoffee className="text-green-700 text-2xl mb-2" />
                        <h3 className="text-green-900 font-bold text-lg mb-2">Không gian tiện nghi</h3>
                        <p className="text-green-800 text-base">Thư giãn, học tập hoặc làm việc trong một không gian sáng tạo, yên tĩnh và hiện đại.</p>
                    </div>
                    <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
                        <FaMapMarkerAlt className="text-green-700 text-2xl mb-2" />
                        <h3 className="text-green-900 font-bold text-lg mb-2">Chuỗi cửa hàng phủ rộng</h3>
                        <p className="text-green-800 text-base">Dễ dàng tìm thấy AM Coffee trên toàn quốc, luôn đồng hành cùng bạn mọi lúc mọi nơi.</p>
                    </div>
                </div>
            </section>

            {/* Section Sản phẩm */}
            <section className="bg-[#f8f5ee] w-full py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-yellow-600 font-bold text-xl mb-2 tracking-widest uppercase">Sản phẩm</h2>
                    <h3 className="text-green-900 font-extrabold text-3xl md:text-4xl mb-3">Đa dạng &amp; đậm chất Việt</h3>
                    {loading ? (
                        <div className="flex justify-center items-center py-12">
                            <p className="text-gray-600">Đang tải sản phẩm...</p>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-8 mb-6">
                                {products.map((product) => (
                                    <div key={product.id} className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                                        <div className="relative overflow-hidden bg-gray-200 h-64">
                                            <img
                                                src={product.image_url}
                                                alt={product.name}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                            />
                                        </div>
                                        <div className="p-4">
                                            <h3 className="text-lg font-bold text-green-900 mb-2 line-clamp-2 group-hover:text-green-700 transition-colors">
                                                {product.name}
                                            </h3>
                                            <p className="text-xl text-green-700 font-extrabold">
                                                {product.price?.toLocaleString('vi-VN')}đ
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-center mt-6">
                                <a href="/products" className="bg-yellow-600 text-green-900 font-extrabold py-3 px-10 rounded-full shadow hover:bg-yellow-700 transition-all inline-block">
                                    XEM MENU
                                </a>
                            </div>
                        </>
                    )}
                </div>
            </section>

            {/* Feedback Section */}
            <Feedback />

            {/* Footer */}
            <footer className="bg-white mt-auto py-3 text-center text-green-700 border-t">
                <p>© {new Date().getFullYear()} AM Coffee Vietnam. Tôn vinh cà phê và kết nối mọi người.</p>
            </footer>
        </div>
    );
}

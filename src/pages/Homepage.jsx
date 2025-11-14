import { FaStar, FaCoffee, FaMapMarkerAlt } from "react-icons/fa";
import banner from '../assets/starbucks-banner.jpg';

import Header from '../components/Header.jsx';

export default function Homepage() {
    return (
        <div className="bg-[#eae1d3] min-h-screen w-full">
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mt-8 mb-6">
                        {/* Mẫu một sản phẩm */}
                        <div className="flex flex-col items-center">
                            <img src="https://geminicoffee.vn/wp-content/uploads/2023/06/xoai-chanh-leo-dua-hau.png" alt="Xoài chanh leo dưa hấu" className="w-[220px] h-[300px] object-cover rounded-lg shadow-lg" />
                            <span className="mt-4 text-lg text-gray-800 font-bold">Xoài chanh leo dưa hấu</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <img src="https://geminicoffee.vn/wp-content/uploads/2023/06/dua-nha-dam.png" alt="Dứa nha đam" className="w-[220px] h-[300px] object-cover rounded-lg shadow-lg" />
                            <span className="mt-4 text-lg text-gray-800 font-bold">Dứa nha đam</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <img src="https://geminicoffee.vn/wp-content/uploads/2023/06/dua-hau-vai.png" alt="Dưa hấu vải" className="w-[220px] h-[300px] object-cover rounded-lg shadow-lg" />
                            <span className="mt-4 text-lg text-gray-800 font-bold">Dưa hấu vải</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <img src="https://geminicoffee.vn/wp-content/uploads/2023/06/oi-la-nep.png" alt="Ổi lá nếp" className="w-[220px] h-[300px] object-cover rounded-lg shadow-lg" />
                            <span className="mt-4 text-lg text-gray-800 font-bold">Ổi lá nếp</span>
                        </div>
                    </div>
                    <div className="flex justify-center mt-2">
                        <button className="bg-yellow-600 text-green-900 font-extrabold py-3 px-10 rounded-full shadow hover:bg-yellow-700 transition-all">
                            XEM MENU
                        </button>
                    </div>
                </div>
            </section>


            {/* Footer */}
            <footer className="bg-white mt-5 py-3 text-center text-green-700 border-t">
                <p>© {new Date().getFullYear()} AM Coffee Vietnam. Tôn vinh cà phê và kết nối mọi người.</p>
            </footer>
        </div>
    );
}

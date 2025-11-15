import Header from "../components/Header";
import aboutUsDesc from '../assets/about-us-desc.jpg';
import { FaFacebook, FaTiktok } from "react-icons/fa"; // Thêm icon mạng xã hội

export default function AboutUs() {
    return (
        <div className="bg-[#eae1d3] min-h-screen w-full font-sans">
            {/* Header */}
            <Header />

            {/* Section giới thiệu công ty */}
            <div className="flex flex-col-reverse md:flex-row items-center justify-center bg-[#f8f5ee] my-auto py-10 px-auto">
                <div className="flex-1 flex flex-col justify-center px-0 md:px-4">
                    <h1 className="text-[2.3rem] md:text-[2.7rem] font-extrabold tracking-tight text-green-900 mb-2 text-left">
                        Công ty AM COFFEE
                    </h1>
                    <p className="text-green-900 text-lg mb-2 font-medium text-left">
                        Mỗi tuần AM Coffee trên khắp thế giới phục vụ hàng triệu thức uống đến tay khách hàng.<br />
                        Và AM Coffee cam kết rằng sẽ phục vụ từng khách hàng duy nhất tại một thời điểm.
                    </p>
                </div>
                <div className="flex-1 flex justify-center items-center mb-6 md:mb-0">
                    <img
                        src={aboutUsDesc}
                        alt="AM Coffee"
                        className="w-full md:max-w-[340px] h-[170px] md:h-[210px] object-cover rounded-xl shadow-lg"
                        style={{ minWidth: '220px' }}
                    />
                </div>
            </div>


            {/* Section văn bản thông tin */}
            <section className="bg-[#f5eedd] w-full px-4 md:px-10 py-10 mt-4 rounded-lg">
                <div className="max-w-6xl mx-auto">
                    <p className="text-base text-black font-medium mb-4 text-justify leading-relaxed">
                        Tất cả cá thức uống của AM Coffee sẽ được phục vụ tận tay khách hàng ngay tại quầy bar của quán.
                    </p>
                    <p className="text-base text-black font-medium mb-4 text-justify leading-relaxed">
                        Đây là mối liên kết giữa AM Coffee và khách hàng.
                    </p>
                    <p className="text-base text-black font-medium mb-4 text-justify leading-relaxed">
                        AM Coffee cam kết mối liên hệ này xuất phát từ sự trân trọng của chúng tôi – chúng tôi cam kết phục vụ sản phẩm cà phê với
                        <span className="font-bold text-green-700"> chất lượng tốt nhất</span>
                        , tạo mối liên kết đến từng khách hàng và thực hiện trách nhiệm với cộng đồng và xã hội tại nơi AM Coffee hoạt động kinh doanh.
                    </p>
                    <p className="text-base text-black font-medium mb-1 text-justify leading-relaxed">
                        Khởi nghiệp với một quán chuyên bán cà phê từ <span className="font-bold text-green-700">hơn 50 năm về trước</span>, đến thời điểm hiện tại, tại mỗi một quốc gia mà AM Coffee hướng tới, mỗi một địa điểm mà AM Coffee dự định hoạt động kinh doanh, AM Coffee cố gắng hoàn thiện và tạo dựng một môi trường tốt hơn những gì mà AM Coffee đã làm.
                    </p>
                </div>
            </section>

            {/* Section mạng xã hội */}
            <section className="w-full py-3 bg-[#f8f5ee] mt-4 rounded-xl">
                <div className="max-w-2xl mx-auto flex flex-col items-center">
                    <h3 className="text-xl font-bold text-green-900 mb-2">Kết nối với chúng tôi</h3>
                    <p className="mb-2 text-green-800 text-base">Bạn có thể liên hệ và theo dõi AM Coffee qua các nền tảng mạng xã hội:</p>
                    <div className="flex gap-10">
                        <a
                            href="https://www.facebook.com/profile.php?id=61582820806386"
                            target="_blank"
                            className="flex items-center gap-2 px-4 py-2 bg-[#eae1d3] border-2 border-green-700 text-green-900 rounded-xl text-lg font-semibold shadow hover:bg-green-700 hover:text-white transition"
                            rel="noopener noreferrer"
                        >
                            <FaFacebook className="text-2xl" /> Facebook
                        </a>
                        <a
                            href="https://tiktok.com"
                            target="_blank"
                            className="flex items-center gap-2 px-4 py-2 bg-[#eae1d3] border-2 border-green-700 text-green-900 rounded-xl text-lg font-semibold shadow hover:bg-green-700 hover:text-white transition"
                            rel="noopener noreferrer"
                        >
                            <FaTiktok className="text-2xl" /> Tiktok
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}

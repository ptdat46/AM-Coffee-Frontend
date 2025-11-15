import logo from '../assets/starbucks-logo.jpg';
import { FiMenu } from "react-icons/fi";
import Cookies from 'js-cookie';

export default function Header() {
    const handleLogout = () => {
        Cookies.remove('authToken');
        Cookies.remove('authRole');
        Cookies.remove('email');
        Cookies.remove('name');
        window.location.href = '/';
    }

    return (
        <header className="bg-white shadow px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <img
                    src={logo}
                    alt="AM Coffee Logo"
                    className="w-12 h-12"
                />
                <span className="text-2xl font-bold text-green-800 ml-2">
                    AM COFFEE
                </span>
            </div>
            <nav className="hidden md:flex gap-8">
                <a href="/" className="text-green-800 font-medium hover:underline">
                    Trang chủ
                </a>
                <a href="/about-us" className="text-green-800 font-medium hover:underline">
                    Về chúng tôi
                </a>
                <a href="/products" className="text-green-800 font-medium hover:underline">
                    Sản phẩm
                </a>
                <a href="/news" className="text-green-800 font-medium hover:underline">
                    Tin tức
                </a>
                {!Cookies.get('name') ? (
                    <a href="/login" className="text-green-800 font-medium hover:underline">
                        Đăng nhập
                    </a>
                ) : (<>
                    <p className="text-green-800 font-medium">
                    Xin chào, {Cookies.get('name')}
                    </p>
                    <button onClick={handleLogout} className="hover:underline cursor-pointer text-green-800 font-medium">Đăng xuất</button>
                    </>
                )}

            </nav>
            <div className="md:hidden">
                <FiMenu size={28} className="text-green-800" />
            </div>
        </header>
    )
}
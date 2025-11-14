import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { api, setAuthToken } from "../utils/api";
import Cookies from 'js-cookie';
import toast, { Toaster } from "react-hot-toast";
import Header from '../components/Header';
import { FaFacebook, FaGoogle } from "react-icons/fa";

const Login = () => {

    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);

    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    });

    const [registerData, setRegisterData] = useState({
        name: '',
        email: '',
        password: '',
        repassword: ''
    });

    const handleLoginChange = (e) => {
        const { name, value } = e.target;
        setLoginData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleRegisterChange = (e) => {
        const { name, value } = e.target;
        setRegisterData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isLogin) {
            const fetchData = async () => {
                const res = await api.post("/login", loginData);
                if (res.success) {
                    setAuthToken(res.data.data.token);
                    Cookies.set('email', loginData.email);
                    Cookies.set('name', res.data.data.user.name);
                    toast.success(res.data.message + '. Redirecting to dashboard in 1 seconds...');
                    setTimeout(() => {
                        navigate('/');
                    }, 1000);
                } else {
                    toast.error(res.data.message);
                    setLoginData({
                        email: '',
                        password: ''
                    })
                }
            }
            fetchData();
        } else {
            const fetchData = async () => {
                const res = await api.post("/register", registerData);
                if (res.success) {
                    toast.success(res.data.message + '. Please log in again!');
                    setRegisterData({
                        name: '',
                        email: '',
                        password: '',
                        repassword: ''
                    })
                    setLoginData({
                        email: registerData.email,
                        password: registerData.password
                    })
                    setIsLogin(true);
                } else {
                    setRegisterData({
                        name: '',
                        email: '',
                        password: '',
                        repassword: ''
                    })
                    toast.error(res.data.message);
                }
            }
            fetchData();
        }
    };

    const handleBackToHome = () => {
        navigate("/")
    };

    return (
        <div className="min-h-screen bg-[#f5efe6] flex flex-col">
            {/* Header ở trên cùng */}
            <Header />
            <Toaster position="top-right" />
            <div className="flex flex-1 items-center justify-center p-4">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
                    {/* Tabs */}
                    <div className="bg-[#f5efe6] p-1 m-4 rounded-xl flex">
                        <button
                            onClick={() => setIsLogin(true)}
                            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${isLogin ? "bg-green-800 text-white shadow-sm" : "text-green-800 bg-white hover:text-green-900"
                                }`}
                        >
                            Đăng nhập
                        </button>
                        <button
                            onClick={() => setIsLogin(false)}
                            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${!isLogin ? "bg-green-800 text-white shadow-sm" : "text-green-800 bg-white hover:text-green-900"
                                }`}
                        >
                            Đăng ký
                        </button>
                    </div>
                    {/* Form nội dung */}
                    <div className="p-6 pt-2">
                        <div className="text-center mb-6">
                            <h2 className="text-2xl font-bold text-green-800 mb-2">
                                {isLogin ? "Chào mừng trở lại!" : "Tạo tài khoản mới"}
                            </h2>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {isLogin ? (
                                <>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={loginData.email}
                                            onChange={handleLoginChange}
                                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-300 bg-white"
                                            placeholder="Nhập email của bạn. Ví dụ: example@gmail.com"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                                            Mật khẩu
                                        </label>
                                        <input
                                            type="password"
                                            id="password"
                                            name="password"
                                            value={loginData.password}
                                            onChange={handleLoginChange}
                                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-300 bg-white"
                                            placeholder="Nhập mật khẩu"
                                            required
                                        />
                                    </div>
                                </>
                            ) : (
                                /* Form đăng ký */
                                <>
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                                            Họ và tên
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={registerData.name}
                                            onChange={handleRegisterChange}
                                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-300 bg-white"
                                            placeholder="Nhập họ và tên"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="register-email" className="block text-sm font-medium text-slate-700 mb-2">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="register-email"
                                            name="email"
                                            value={registerData.email}
                                            onChange={handleRegisterChange}
                                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-300 bg-white"
                                            placeholder="Nhập email. Ví dụ: example@gmail.com"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="register-password" className="block text-sm font-medium text-slate-700 mb-2">
                                            Mật khẩu
                                        </label>
                                        <input
                                            type="password"
                                            id="register-password"
                                            name="password"
                                            value={registerData.password}
                                            onChange={handleRegisterChange}
                                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-300 bg-white"
                                            placeholder="Nhập mật khẩu"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="repassword" className="block text-sm font-medium text-slate-700 mb-2">
                                            Xác nhận mật khẩu
                                        </label>
                                        <input
                                            type="password"
                                            id="repassword"
                                            name="repassword"
                                            value={registerData.repassword}
                                            onChange={handleRegisterChange}
                                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-300 bg-white"
                                            placeholder="Nhập lại mật khẩu"
                                            required
                                        />
                                    </div>
                                </>
                            )}
                            <button
                                type="submit"
                                className="w-full py-3 px-4 bg-green-800 hover:bg-green-900 text-white font-medium rounded-lg shadow-lg transition-all duration-300"
                            >
                                {isLogin ? "Đăng nhập" : "Đăng ký"}
                            </button>
                            {isLogin ? (
                                <div className="flex flex-col gap-3">
                                    <button
                                        type="button"
                                        onClick={console.log('dăng nhap qua fb')}
                                        className="w-full py-3 px-4 bg-blue-700 hover:bg-blue-800 text-white font-medium rounded-lg shadow transition-all duration-300 flex items-center justify-center gap-2"
                                    >
                                        <FaFacebook size={22} />
                                        Đăng nhập bằng Facebook
                                    </button>
                                    <button
                                        type="button"
                                        onClick={console.log('dăng nhap qua google')}
                                        className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg shadow transition-all duration-300 flex items-center justify-center gap-2"
                                    >
                                        <FaGoogle size={22} />
                                        Đăng nhập bằng Google
                                    </button>
                                </div>
                            ) : (<></>)}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;

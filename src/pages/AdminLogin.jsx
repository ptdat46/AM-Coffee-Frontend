import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { api, setAuthToken, setAuthRole } from "../utils/api";
import Cookies from 'js-cookie';
import toast, { Toaster } from "react-hot-toast";
import AdminHeader from '../components/Admin/AdminHeader';
import { FaSpinner } from "react-icons/fa";

const Login = () => {
    const [isLoading, setIsLoading] = useState(false);
    const resetCookies = () => {
        Cookies.remove('email');
        Cookies.remove('name');
        Cookies.remove('authToken');
    }

    useEffect(() => {
        resetCookies();
    }, []);

    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    });

    const handleLoginChange = (e) => {
        const { name, value } = e.target;
        setLoginData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        const fetchData = async () => {
            const res = await api.post("/admin/login", loginData);
            if (res.success) {
                setAuthToken(res.data.token);
                Cookies.set('email', loginData.email);
                Cookies.set('name', res.data.user.name || loginData.email);
                setAuthRole('admin');
                toast.success('Đăng nhập thành công. Chuyển trang trong vòng 1s...');
                setTimeout(() => {
                    navigate('/admin/dashboard');
                }, 1000);
            } else {
                toast.error(res.error);
                setLoginData({
                    email: '',
                    password: ''
                })
            }
        }
        fetchData();
    };
    
    return (
        <div className="min-h-screen bg-[#f5efe6] flex flex-col">
            {/* Header ở trên cùng */}
            <AdminHeader />
            <Toaster position="top-right" />
            <div className="flex flex-1 items-center justify-center p-4">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
                    {/* Form nội dung */}
                    <div className="p-6 pt-2">
                        <div className="text-center mb-6">
                            <h2 className="text-2xl font-bold text-green-800 my-2">
                                Admin
                            </h2>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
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
                                    placeholder="Nhập email của admin"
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

                            <button
                                type="submit"
                                className={`w-full py-3 px-4 ${isLoading ? 'bg-gray-400' : 'bg-green-800 hover:bg-green-900'
                                    } text-white font-medium rounded-lg shadow-lg transition-all duration-300 flex items-center justify-center`}
                                disabled={isLoading}
                            > Đăng nhập  
                            {isLoading && (
                                <FaSpinner className="ml-2 animate-spin" />
                            )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;

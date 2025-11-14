import logo from '../../assets/starbucks-logo.jpg';
import { FiMenu } from "react-icons/fi";
import Cookies from 'js-cookie';
import React, { useState, useEffect } from 'react';

export default function Header() {
    return (
        <header className="bg-white shadow px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <img
                    src={logo}
                    alt="AM Coffee Logo"
                    className="w-12 h-12"
                />{!Cookies.get('name') ? (
                    <span className="text-2xl font-bold text-green-800 ml-2">
                    AM COFFEE
                </span>
                ) : (<span className="text-2xl font-bold text-green-800 ml-2">
                    AM COFFEE's ADMIN
                </span>)}
                
            </div>
            <nav className="hidden md:flex gap-8">
                <a href="/" className="text-green-800 font-medium hover:underline">
                    Trang chủ
                </a>
                {!Cookies.get('name') ? (
                    <a href="/login" className="text-green-800 font-medium hover:underline">
                        Đăng nhập
                    </a>
                ) : (<p className="text-green-800 font-medium">
                    Admin
                </p>)}

            </nav>
            <div className="md:hidden">
                <FiMenu size={28} className="text-green-800" />
            </div>
        </header>
    )
}
'use client'
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-red-700 text-white sticky top-0 z-50 shadow-lg">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="text-3xl">🍃</div>
                        <h1 className="text-2xl font-bold">Auraleaf</h1>
                    </div>

                    <nav className="hidden md:flex items-center space-x-6">
                        <a href="#hero" className="hover:text-yellow-300 transition">Trang chủ</a>
                        <a href="#products" className="hover:text-yellow-300 transition">Sản phẩm</a>
                        <a href="#about" className="hover:text-yellow-300 transition">Về chúng tôi</a>
                        <a href="#contact" className="hover:text-yellow-300 transition">Liên hệ</a>
                        <button className="bg-yellow-400 text-red-900 px-6 py-2 rounded-full font-semibold hover:bg-yellow-300 transition">
                            Đặt hàng ngay
                        </button>
                    </nav>

                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden"
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {isMenuOpen && (
                    <nav className="md:hidden mt-4 pb-4 space-y-3">
                        <a href="#hero" className="block hover:text-yellow-300 transition">Trang chủ</a>
                        <a href="#products" className="block hover:text-yellow-300 transition">Sản phẩm</a>
                        <a href="#about" className="block hover:text-yellow-300 transition">Về chúng tôi</a>
                        <a href="#contact" className="block hover:text-yellow-300 transition">Liên hệ</a>
                    </nav>
                )}
            </div>
        </header>
    );
}
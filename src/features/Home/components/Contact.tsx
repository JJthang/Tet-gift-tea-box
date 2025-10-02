'use client'
import React, { useState } from 'react'

export const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất.');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="container mx-auto px-4 py-16">
            <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-12">
                <h2 className="text-3xl font-bold text-center text-red-900 mb-4">NHẬN TƯ VẤN SẢN PHẨM</h2>
                <p className="text-center text-gray-600 mb-8">Để lại thông tin, chúng tôi sẽ liên hệ ngay</p>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">Tên</label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-red-600 focus:outline-none transition"
                            placeholder="Nhập tên của bạn"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">Email</label>
                        <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-red-600 focus:outline-none transition"
                            placeholder="email@example.com"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">Nội dung cần tư vấn</label>
                        <textarea
                            required
                            rows={4}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-red-600 focus:outline-none transition"
                            placeholder="Vui lòng mô tả nhu cầu của bạn..."
                        ></textarea>
                    </div>
                    <button type="submit" className="w-full bg-gradient-to-r from-red-600 to-orange-600 text-white py-4 rounded-full text-lg font-bold hover:shadow-xl transition">
                        Gửi thông tin
                    </button>
                </form>
            </div>
        </section>
    )
}

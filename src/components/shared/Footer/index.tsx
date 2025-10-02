import React from 'react'
import { Star, Phone, Mail, MapPin } from 'lucide-react';

type Props = {}

export const Footer = (props: Props) => {
    return (
        <footer className="bg-red-900 text-white py-12">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="text-3xl">🍃</div>
                            <h3 className="text-2xl font-bold">Auraleaf</h3>
                        </div>
                        <p className="text-red-200 leading-relaxed">
                            Đem tinh hoa trà Việt đến mọi nhà, lan tỏa văn hóa uống trà truyền thống trong kỷ nguyên hiện đại.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xl font-bold mb-4">Thông tin liên hệ của Auraleaf</h4>
                        <div className="space-y-3">
                            <div className="flex items-center space-x-3">
                                <Phone className="w-5 h-5" />
                                <span>1900 xxxx</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Mail className="w-5 h-5" />
                                <span>info@auraleaf.vn</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <MapPin className="w-5 h-5" />
                                <span>Hà Nội, Việt Nam</span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-xl font-bold mb-4">Thông tin về trà và lối sống</h4>
                        <button className="w-full bg-yellow-400 text-red-900 py-3 rounded-full font-bold hover:bg-yellow-300 transition mb-4">
                            Website
                        </button>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 bg-white text-red-900 rounded-full flex items-center justify-center hover:bg-yellow-400 transition text-xl">
                                f
                            </a>
                            <a href="#" className="w-10 h-10 bg-white text-red-900 rounded-full flex items-center justify-center hover:bg-yellow-400 transition text-xl">
                                in
                            </a>
                            <a href="#" className="w-10 h-10 bg-white text-red-900 rounded-full flex items-center justify-center hover:bg-yellow-400 transition text-xl">
                                ig
                            </a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-red-700 pt-8 text-center text-red-200">
                    <p>© 2025 Auraleaf. Tất cả quyền được bảo lưu.</p>
                </div>
            </div>
        </footer>
    )
}

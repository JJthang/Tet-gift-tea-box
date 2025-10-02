'use client'
import React, { useState } from 'react';
import { ChevronDown, Gift, Heart, Users, Package, Star, Phone, Mail, MapPin, Menu, X } from 'lucide-react';

export default function AuraleafLanding() {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const products = [
        {
            id: 1,
            name: 'Set Quà Đỏ',
            category: 'set-qua-dac-biet',
            image: '🎁',
            price: '899.000đ',
            desc: 'Hộp quà cao cấp với 5 loại trà đặc sản'
        },
        {
            id: 2,
            name: 'Set Quà Vàng',
            category: 'set-qua-dac-biet',
            image: '🎁',
            price: '1.299.000đ',
            desc: 'Hộp quà sang trọng với trà hảo hạng'
        },
        {
            id: 3,
            name: 'Set Quà Luxury',
            category: 'set-qua-dac-biet',
            image: '🎁',
            price: '1.899.000đ',
            desc: 'Hộp quà đẳng cấp dành cho doanh nghiệp'
        },
        {
            id: 4,
            name: 'Ấm Trà Sứ',
            category: 'am-tra-tu-su',
            image: '🫖',
            price: '450.000đ',
            desc: 'Bộ ấm trà gốm sứ Bát Tràng'
        },
        {
            id: 5,
            name: 'Bộ Ấm Trà Cao Cấp',
            category: 'am-tra-tu-su',
            image: '🫖',
            price: '850.000đ',
            desc: 'Bộ ấm trà men ngọc cực đẹp'
        },
        {
            id: 6,
            name: 'Set Chén Trà',
            category: 'am-tra-tu-su',
            image: '🍵',
            price: '320.000đ',
            desc: 'Bộ 6 chén trà thủ công tinh xảo'
        },
        {
            id: 7,
            name: 'Hộp Quà Tết Mix & Match',
            category: 'hop-qua-tet-mix',
            image: '🎊',
            price: 'Liên hệ',
            desc: 'Tự chọn trà và phụ kiện theo ý thích'
        },
        {
            id: 8,
            name: 'Combo Trà + Ấm',
            category: 'hop-qua-tet-mix',
            image: '🎊',
            price: '1.199.000đ',
            desc: 'Kết hợp trà thượng hạng và bộ ấm đẹp'
        },
        {
            id: 9,
            name: 'Set Trà Văn Hóa',
            category: 'hop-qua-tet-mix',
            image: '🎊',
            price: '950.000đ',
            desc: 'Trà Việt kết hợp văn hóa truyền thống'
        },
        {
            id: 10,
            name: 'Hộp Trà Sen',
            category: 'set-an-va-tra',
            image: '🌸',
            price: '680.000đ',
            desc: 'Trà sen Tây Hồ thơm ngát hương sen'
        },
        {
            id: 11,
            name: 'Hộp Trà Ô Long',
            category: 'set-an-va-tra',
            image: '🍃',
            price: '590.000đ',
            desc: 'Trà Ô Long núi cao thơm dịu'
        },
        {
            id: 12,
            name: 'Hộp Trà Phổ Nhĩ',
            category: 'set-an-va-tra',
            image: '🍂',
            price: '750.000đ',
            desc: 'Trà Phổ Nhĩ 10 năm tuổi cao cấp'
        }
    ];

    const filteredProducts = selectedCategory === 'all'
        ? products
        : products.filter(p => p.category === selectedCategory);

    const partners = ['🏢 Viettel', '🏢 Vingroup', '🏢 FPT', '🏢 BIDV', '🏢 Vietcombank', '🏢 Masan'];

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất.');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-red-50 via-orange-50 to-yellow-50">
            {/* Header */}
            <header className="bg-red-700 text-white sticky top-0 z-50 shadow-lg">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="text-3xl">🍃</div>
                            <h1 className="text-2xl font-bold">Auraleaf</h1>
                        </div>

                        {/* Desktop Menu */}
                        <nav className="hidden md:flex items-center space-x-6">
                            <a href="#hero" className="hover:text-yellow-300 transition">Trang chủ</a>
                            <a href="#products" className="hover:text-yellow-300 transition">Sản phẩm</a>
                            <a href="#about" className="hover:text-yellow-300 transition">Về chúng tôi</a>
                            <a href="#contact" className="hover:text-yellow-300 transition">Liên hệ</a>
                            <button className="bg-yellow-400 text-red-900 px-6 py-2 rounded-full font-semibold hover:bg-yellow-300 transition">
                                Đặt hàng ngay
                            </button>
                        </nav>

                        {/* Mobile Menu Button */}
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>

                    {/* Mobile Menu */}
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

            {/* Hero Section */}
            <section id="hero" className="container mx-auto px-4 py-16">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-5xl font-bold text-red-900 mb-6">
                            Hộp Quà Trà Tết 2025
                            <span className="block text-3xl text-orange-600 mt-2">Tinh Hoa Đất Việt</span>
                        </h2>
                        <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                            Khám phá bộ sưu tập hộp quà trà cao cấp, mang đến sự thịnh vượng và phú quý trong năm mới.
                            Sản phẩm hữu cơ 100%, đóng gói sang trọng, thích hợp làm quà tặng Tết cho đối tác và người thân.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="bg-red-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-700 transition shadow-lg">
                                Xem bộ sưu tập
                            </button>
                            <button className="border-2 border-red-600 text-red-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-50 transition">
                                Tư vấn miễn phí
                            </button>
                        </div>
                    </div>
                    <div className="bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition">
                        <div className="text-9xl text-center mb-4">🎁</div>
                        <h3 className="text-2xl font-bold text-center text-red-900">
                            Hình ảnh sản phẩm hộp quà Tết của Auraleaf
                        </h3>
                        <p className="text-center text-gray-600 mt-4">
                            Hộp quà được thiết kế tinh tế với gam màu đỏ - vàng truyền thống
                        </p>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="bg-white py-16">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div className="text-center p-6 rounded-2xl hover:bg-red-50 transition">
                            <Gift className="w-16 h-16 text-red-600 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-red-900 mb-2">Giấy chứng nhận</h3>
                            <p className="text-gray-600">Sản phẩm có chứng nhận chất lượng</p>
                        </div>
                        <div className="text-center p-6 rounded-2xl hover:bg-orange-50 transition">
                            <Heart className="w-16 h-16 text-orange-600 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-orange-900 mb-2">Giấy chứng nhận</h3>
                            <p className="text-gray-600">Cam kết trà hữu cơ 100%</p>
                        </div>
                        <div className="text-center p-6 rounded-2xl hover:bg-yellow-50 transition">
                            <Users className="w-16 h-16 text-yellow-700 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-yellow-900 mb-2">Giao hàng cẩn thận</h3>
                            <p className="text-gray-600">Đóng gói cẩn thận, giao hàng nhanh</p>
                        </div>
                        <div className="text-center p-6 rounded-2xl hover:bg-green-50 transition">
                            <Package className="w-16 h-16 text-green-600 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-green-900 mb-2">Hỗ trợ tư vấn</h3>
                            <p className="text-gray-600">Tư vấn miễn phí 24/7</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Section */}
            <section className="py-12 bg-gradient-to-r from-red-100 to-orange-100">
                <div className="container mx-auto px-4 text-center">
                    <p className="text-gray-700 text-lg mb-6">✨ Sản phẩm được chọn bởi các Tập đoàn hàng đầu Việt Nam ✨</p>
                    <div className="flex flex-wrap justify-center items-center gap-8">
                        {partners.map((partner, i) => (
                            <div key={i} className="text-2xl font-semibold text-red-900 bg-white px-6 py-3 rounded-lg shadow">
                                {partner}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Products Section */}
            <section id="products" className="container mx-auto px-4 py-16">
                <h2 className="text-4xl font-bold text-center text-red-900 mb-4">Nội dung</h2>
                <p className="text-center text-gray-600 mb-12 text-lg">Khám phá bộ sưu tập quà tặng Tết đa dạng</p>

                {/* Category Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    <button
                        onClick={() => setSelectedCategory('all')}
                        className={`px-6 py-3 rounded-full font-semibold transition ${selectedCategory === 'all'
                            ? 'bg-red-600 text-white'
                            : 'bg-white text-red-600 border-2 border-red-600 hover:bg-red-50'
                            }`}
                    >
                        Tất cả
                    </button>
                    <button
                        onClick={() => setSelectedCategory('set-qua-dac-biet')}
                        className={`px-6 py-3 rounded-full font-semibold transition ${selectedCategory === 'set-qua-dac-biet'
                            ? 'bg-red-600 text-white'
                            : 'bg-white text-red-600 border-2 border-red-600 hover:bg-red-50'
                            }`}
                    >
                        Tiêu đề: Set Quà Đặc Biệt
                    </button>
                    <button
                        onClick={() => setSelectedCategory('am-tra-tu-su')}
                        className={`px-6 py-3 rounded-full font-semibold transition ${selectedCategory === 'am-tra-tu-su'
                            ? 'bg-red-600 text-white'
                            : 'bg-white text-red-600 border-2 border-red-600 hover:bg-red-50'
                            }`}
                    >
                        Ấm Trà & Tử Sa
                    </button>
                    <button
                        onClick={() => setSelectedCategory('hop-qua-tet-mix')}
                        className={`px-6 py-3 rounded-full font-semibold transition ${selectedCategory === 'hop-qua-tet-mix'
                            ? 'bg-red-600 text-white'
                            : 'bg-white text-red-600 border-2 border-red-600 hover:bg-red-50'
                            }`}
                    >
                        Hộp Quà Tết Mix & Match
                    </button>
                    <button
                        onClick={() => setSelectedCategory('set-an-va-tra')}
                        className={`px-6 py-3 rounded-full font-semibold transition ${selectedCategory === 'set-an-va-tra'
                            ? 'bg-red-600 text-white'
                            : 'bg-white text-red-600 border-2 border-red-600 hover:bg-red-50'
                            }`}
                    >
                        Set Ăn & Trà
                    </button>
                </div>

                {/* Products Grid */}
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    {filteredProducts.map(product => (
                        <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2">
                            <div className="bg-gradient-to-br from-red-100 to-orange-100 h-64 flex items-center justify-center text-9xl">
                                {product.image}
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-red-900 mb-2">{product.name}</h3>
                                <p className="text-gray-600 mb-4">{product.desc}</p>
                                <div className="flex items-center justify-between">
                                    <span className="text-2xl font-bold text-red-600">{product.price}</span>
                                    <button className="bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition">
                                        Đặt ngay
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <button className="bg-gradient-to-r from-red-600 to-orange-600 text-white px-12 py-4 rounded-full text-lg font-bold hover:shadow-xl transition">
                        ĐẶT HÀNG NGAY
                    </button>
                </div>
            </section>

            {/* Partner Logos */}
            <section className="bg-white py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-red-900 mb-12">
                        Logo các đối tác của Auraleaf
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                            <div key={i} className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-8 flex items-center justify-center text-6xl hover:scale-110 transition shadow">
                                🏢
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="bg-gradient-to-r from-yellow-50 to-orange-50 py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-red-900 mb-4">Thông tin về trà và văn hóa premium</h2>
                    <p className="text-center text-gray-600 mb-12">Khách hàng nói gì về Auraleaf</p>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { name: 'Chị Nguyễn Lan', role: 'Giám đốc Marketing', text: 'Chất lượng trà tuyệt vời, đóng gói sang trọng. Rất hài lòng!' },
                            { name: 'Anh Trần Minh', role: 'CEO Startup', text: 'Đã đặt 50 hộp quà Tết cho nhân viên. Mọi người đều khen ngợi!' },
                            { name: 'Cô Mai Hương', role: 'Chủ doanh nghiệp', text: 'Dịch vụ chuyên nghiệp, giao hàng đúng hẹn. Sẽ ủng hộ lâu dài!' }
                        ].map((testimonial, i) => (
                            <div key={i} className="bg-white rounded-2xl p-8 shadow-lg">
                                <div className="flex items-center mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                                <div className="flex items-center">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-400 to-orange-400 flex items-center justify-center text-white font-bold text-xl mr-4">
                                        {testimonial.name[0]}
                                    </div>
                                    <div>
                                        <p className="font-bold text-red-900">{testimonial.name}</p>
                                        <p className="text-sm text-gray-600">{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form */}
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

            {/* Footer */}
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
        </div>
    );
}
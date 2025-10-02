import React from 'react'


export const HeroSection = () => {
    return (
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
    )
}


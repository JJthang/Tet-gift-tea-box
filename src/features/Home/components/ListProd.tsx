import { ifProduct } from '@/types/home.type'
import React from 'react'

type Props = {
    prod: ifProduct[],
    handFilterData: (val: string) => void,
    selectedCategory: string
}

export const ListProd = ({ prod, handFilterData, selectedCategory }: Props) => {
    return (
        <section id="products" className="container mx-auto px-4 py-16">
            <h2 className="text-4xl font-bold text-center text-red-900 mb-4">Nội dung</h2>
            <p className="text-center text-gray-600 mb-12 text-lg">Khám phá bộ sưu tập quà tặng Tết đa dạng</p>

            {/* Category Tabs */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
                <button
                    onClick={() => handFilterData('all')}
                    className={`px-6 py-3 rounded-full font-semibold transition ${selectedCategory === 'all'
                        ? 'bg-red-600 text-white'
                        : 'bg-white text-red-600 border-2 border-red-600 hover:bg-red-50'
                        }`}
                >
                    Tất cả
                </button>
                <button
                    onClick={() => handFilterData('set-qua-dac-biet')}
                    className={`px-6 py-3 rounded-full font-semibold transition ${selectedCategory === 'set-qua-dac-biet'
                        ? 'bg-red-600 text-white'
                        : 'bg-white text-red-600 border-2 border-red-600 hover:bg-red-50'
                        }`}
                >
                    Tiêu đề: Set Quà Đặc Biệt
                </button>
                <button
                    onClick={() => handFilterData('am-tra-tu-su')}
                    className={`px-6 py-3 rounded-full font-semibold transition ${selectedCategory === 'am-tra-tu-su'
                        ? 'bg-red-600 text-white'
                        : 'bg-white text-red-600 border-2 border-red-600 hover:bg-red-50'
                        }`}
                >
                    Ấm Trà & Tử Sa
                </button>
                <button
                    onClick={() => handFilterData('hop-qua-tet-mix')}
                    className={`px-6 py-3 rounded-full font-semibold transition ${selectedCategory === 'hop-qua-tet-mix'
                        ? 'bg-red-600 text-white'
                        : 'bg-white text-red-600 border-2 border-red-600 hover:bg-red-50'
                        }`}
                >
                    Hộp Quà Tết Mix & Match
                </button>
                <button
                    onClick={() => handFilterData('set-an-va-tra')}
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
                {prod.map(product => (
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
    )
}
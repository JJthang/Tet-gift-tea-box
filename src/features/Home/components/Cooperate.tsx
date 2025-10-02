import { ifProduct } from '@/types/home.type'
import React from 'react'

type Props = {
    partners: string[]
}

export const Cooperate = ({ partners }: Props) => {
    return (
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
    )
}
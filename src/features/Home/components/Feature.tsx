import React from 'react'
import { Gift, Heart, Users, Package } from 'lucide-react';

export const Feature = () => {
    return (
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
    )
}

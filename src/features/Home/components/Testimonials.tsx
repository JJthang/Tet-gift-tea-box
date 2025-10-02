import React from 'react'
import { Star } from 'lucide-react';

export const Testimonials = () => {
    return (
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
    )
}
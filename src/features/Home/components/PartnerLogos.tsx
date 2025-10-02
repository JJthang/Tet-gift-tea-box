import React from 'react'

type Props = {}

export const PartnerLogos = (props: Props) => {
    return (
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
    )
}

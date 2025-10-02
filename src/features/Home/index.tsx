'use client'
import React, { useState } from 'react';
import { partners, products } from '@/constants/home.constant';
import { Cooperate, Feature, HeroSection, ListProd, PartnerLogos, Testimonials } from './components';
import { Footer, Header } from '@/components/shared';

export default function AuraleafLanding() {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const filteredProducts = selectedCategory === 'all'
        ? products
        : products.filter(p => p.category === selectedCategory);

    const handFilterData = (val: string) => {
        setSelectedCategory(val)
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-red-50 via-orange-50 to-yellow-50">
            <Header />
            <HeroSection />
            <Feature />
            <Cooperate partners={partners} />
            <ListProd prod={filteredProducts} handFilterData={handFilterData} selectedCategory={selectedCategory} />
            <PartnerLogos />
            <Testimonials />
            <Footer />
        </div>
    );
}
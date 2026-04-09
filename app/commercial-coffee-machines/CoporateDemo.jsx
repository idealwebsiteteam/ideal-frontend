import React from 'react'
import HeroDemo from './HeroDemo';
import PillarDemo from './pillarsDemo';
import CoporateServiceDemo from './coporateServiceDemo';
import AdvanceDemo from './AdavnceDemo';
import FaqsDemo from '@/components/sections/home/faqsDemo';
import OurBrands from '@/components/sections/home/ourBrands';

function CoporateDemo() {
    return (
        <>
            <HeroDemo />
            <AdvanceDemo />
            <PillarDemo />
            <CoporateServiceDemo />
            <OurBrands />
            <FaqsDemo />
        </>
    )
}

export default CoporateDemo
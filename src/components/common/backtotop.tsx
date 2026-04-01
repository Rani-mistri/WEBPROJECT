
"use client"
import { Button } from '@base-ui/react';
import { ArrowUp } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React, { useEffect, useState } from 'react'
export default function Backtotop() {
    const t=useTranslations('Help');
    const [isVisible, setIsVisible] = useState(false);

    const handleScroll = () => {
        if (window.scrollY > 100) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const isBrowser = () => typeof window !== 'undefined'; //The approach recommended by Next.js

    function scrollToTop() {
        if (!isBrowser()) return;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return (
        <div className=''>
            <Button
                className={`scrollToTopButton ${isVisible ? 'visible' : ''} fixed bottom-5 md:bottom-14 -right-2 md:right-5 bg-brand-accent rounded-full px-2 py-2 md:px-3 md:py-3 mr-6 mb-17.5 z-50 text-white items-center text-xs flex gap-2 animate-bounce`}
                onClick={scrollToTop}
            >
                <ArrowUp className="md:w-6 md:h-6 h-4 w-4" />
            </Button>

            <Button
                className= "fixed -bottom-10 md:bottom-0 -right-4 md:right-5 bg-brand-primary rounded-full  px-2 py-4 mr-6 mb-17.5 z-50 text-white items-center text-xs flex gap-2 justify-center text-center ">
                <h4 className='text-[10px] md:text-sm'>{t('Help')}</h4>
            </Button>
        </div>
    )
}

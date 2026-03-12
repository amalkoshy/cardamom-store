import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'react-feather';
import { useStyle } from '@magento/venia-ui/lib/classify';
import defaultClasses from './heroBanner.module.css';

const SLIDES = [
    {
        id: 1,
        title: 'Premium Green Cardamom',
        subtitle: 'Farm Fresh · Estate Quality',
        description: 'Hand-picked from the misty hills of Kerala. Experience the rich aroma and bold flavor of our signature whole cardamom pods.',
        ctaText: 'Shop Cardamom',
        ctaLink: '/what-is-new.html',
        gradient: 'linear-gradient(135deg, #1a4301 0%, #2d5016 50%, #4a7c23 100%)',
        accent: '#d4a012'
    },
    {
        id: 2,
        title: 'Exotic Spice Collection',
        subtitle: 'Bulk Orders · Wholesale Prices',
        description: 'From saffron to star anise — source the world\'s finest spices and commodities directly from trusted growers.',
        ctaText: 'Explore Spices',
        ctaLink: '/sale.html',
        gradient: 'linear-gradient(135deg, #78350f 0%, #b45309 50%, #d97706 100%)',
        accent: '#fbbf24'
    },
    {
        id: 3,
        title: 'Pure & Natural Commodities',
        subtitle: 'Certified Organic · Direct Trade',
        description: 'Traceable, ethically sourced commodities — pepper, cloves, cinnamon, and more. Quality guaranteed from farm to doorstep.',
        ctaText: 'View Collections',
        ctaLink: '/what-is-new.html',
        gradient: 'linear-gradient(135deg, #3c1518 0%, #69306d 50%, #44355b 100%)',
        accent: '#c4b5fd'
    }
];

const AUTO_PLAY_INTERVAL = 5000;

const HeroBanner = () => {
    const classes = useStyle(defaultClasses);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const goToSlide = useCallback((index) => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setCurrentSlide(index);
        setTimeout(() => setIsTransitioning(false), 600);
    }, [isTransitioning]);

    const nextSlide = useCallback(() => {
        goToSlide((currentSlide + 1) % SLIDES.length);
    }, [currentSlide, goToSlide]);

    const prevSlide = useCallback(() => {
        goToSlide((currentSlide - 1 + SLIDES.length) % SLIDES.length);
    }, [currentSlide, goToSlide]);

    useEffect(() => {
        const timer = setInterval(nextSlide, AUTO_PLAY_INTERVAL);
        return () => clearInterval(timer);
    }, [nextSlide]);

    const slide = SLIDES[currentSlide];

    return (
        <section className={classes.root}>
            <div
                className={classes.slideContainer}
                style={{ background: slide.gradient }}
            >
                <div className={classes.overlay} />
                <div className={classes.content}>
                    <span className={classes.subtitle} style={{ color: slide.accent }}>
                        {slide.subtitle}
                    </span>
                    <h1 className={classes.title}>{slide.title}</h1>
                    <p className={classes.description}>{slide.description}</p>
                    <Link to={slide.ctaLink} className={classes.ctaButton}>
                        {slide.ctaText}
                        <span className={classes.ctaArrow}>→</span>
                    </Link>
                </div>
                <div className={classes.decorativeCircle1} />
                <div className={classes.decorativeCircle2} />
            </div>

            <button
                className={classes.navButton + ' ' + classes.navPrev}
                onClick={prevSlide}
                aria-label="Previous slide"
            >
                <ChevronLeft size={24} />
            </button>
            <button
                className={classes.navButton + ' ' + classes.navNext}
                onClick={nextSlide}
                aria-label="Next slide"
            >
                <ChevronRight size={24} />
            </button>

            <div className={classes.dots}>
                {SLIDES.map((s, index) => (
                    <button
                        key={s.id}
                        className={`${classes.dot} ${index === currentSlide ? classes.dotActive : ''}`}
                        onClick={() => goToSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
};

export default HeroBanner;

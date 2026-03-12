import React from 'react';
import { Link } from 'react-router-dom';
import { useStyle } from '@magento/venia-ui/lib/classify';
import defaultClasses from './featuredCategories.module.css';

const CATEGORIES = [
    {
        id: 1,
        name: 'Cardamom',
        link: '/what-is-new.html',
        gradient: 'linear-gradient(135deg, #1a4301 0%, #4a7c23 100%)',
        icon: '💚'
    },
    {
        id: 2,
        name: 'Black Pepper',
        link: '/sale.html',
        gradient: 'linear-gradient(135deg, #1a1a2e 0%, #4a4a5a 100%)',
        icon: '⚫'
    },
    {
        id: 3,
        name: 'Cinnamon',
        link: '/sale.html',
        gradient: 'linear-gradient(135deg, #78350f 0%, #b45309 100%)',
        icon: '🟤'
    },
    {
        id: 4,
        name: 'Cloves',
        link: '/sale.html',
        gradient: 'linear-gradient(135deg, #3c1518 0%, #69306d 100%)',
        icon: '🌺'
    },
    {
        id: 5,
        name: 'Turmeric',
        link: '/sale.html',
        gradient: 'linear-gradient(135deg, #d97706 0%, #fbbf24 100%)',
        icon: '🟡'
    },
    {
        id: 6,
        name: 'Saffron',
        link: '/sale.html',
        gradient: 'linear-gradient(135deg, #dc2626 0%, #f97316 100%)',
        icon: '🔴'
    }
];

const FeaturedCategories = () => {
    const classes = useStyle(defaultClasses);

    return (
        <section className={classes.root}>
            <div className={classes.header}>
                <h2 className={classes.sectionTitle}>Shop by Spice</h2>
                <p className={classes.sectionSubtitle}>
                    Explore our premium range of spices & commodities
                </p>
            </div>
            <div className={classes.grid}>
                {CATEGORIES.map(cat => (
                    <Link
                        key={cat.id}
                        to={cat.link}
                        className={classes.categoryCard}
                    >
                        <div
                            className={classes.iconWrap}
                            style={{ background: cat.gradient }}
                        >
                            <span className={classes.icon}>{cat.icon}</span>
                        </div>
                        <span className={classes.categoryName}>{cat.name}</span>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default FeaturedCategories;

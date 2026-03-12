import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Shield, RefreshCw, Headphones } from 'react-feather';
import { useStyle } from '@magento/venia-ui/lib/classify';
import defaultClasses from './promoBanners.module.css';

const PROMO_CARDS = [
    {
        id: 1,
        title: 'Harvest Season Sale',
        subtitle: 'Fresh Stock',
        description: 'New crop cardamom & pepper at special prices',
        link: '/sale.html',
        gradient: 'linear-gradient(135deg, #2d5016 0%, #4a7c23 100%)',
        emoji: '🌿'
    },
    {
        id: 2,
        title: 'Bulk Orders',
        subtitle: 'Wholesale Deals',
        description: 'Save more when you buy in larger quantities',
        link: '/sale.html',
        gradient: 'linear-gradient(135deg, #78350f 0%, #d97706 100%)',
        emoji: '📦'
    },
    {
        id: 3,
        title: 'Organic Range',
        subtitle: 'Certified Pure',
        description: 'USDA & India Organic certified spices',
        link: '/what-is-new.html',
        gradient: 'linear-gradient(135deg, #fef3c7 0%, #d4a012 100%)',
        emoji: '🌱'
    }
];

const TRUST_BADGES = [
    { icon: Truck, text: 'Worldwide Shipping', subtext: 'Freshness guaranteed' },
    { icon: Shield, text: 'Quality Certified', subtext: 'FSSAI & ISO approved' },
    { icon: RefreshCw, text: 'Freshness Promise', subtext: 'Or your money back' },
    { icon: Headphones, text: 'Trade Support', subtext: 'Dedicated account manager' }
];

const PromoBanners = () => {
    const classes = useStyle(defaultClasses);

    return (
        <div className={classes.root}>
            {/* Trust Badges */}
            <div className={classes.trustBar}>
                {TRUST_BADGES.map((badge, index) => {
                    const IconComponent = badge.icon;
                    return (
                        <div key={index} className={classes.trustBadge}>
                            <div className={classes.trustIcon}>
                                <IconComponent size={22} />
                            </div>
                            <div className={classes.trustText}>
                                <strong>{badge.text}</strong>
                                <span>{badge.subtext}</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Promo Cards */}
            <div className={classes.promoGrid}>
                {PROMO_CARDS.map(card => (
                    <Link
                        key={card.id}
                        to={card.link}
                        className={classes.promoCard}
                        style={{ background: card.gradient }}
                    >
                        <span className={classes.promoEmoji}>{card.emoji}</span>
                        <span className={classes.promoSubtitle}>{card.subtitle}</span>
                        <h3 className={classes.promoTitle}>{card.title}</h3>
                        <p className={classes.promoDescription}>{card.description}</p>
                        <span className={classes.promoLink}>
                            Shop Now →
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default PromoBanners;

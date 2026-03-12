import React from 'react';
import { useStyle } from '@magento/venia-ui/lib/classify';
import { Meta, Title } from '@magento/venia-ui/lib/components/Head';
import defaultClasses from './homePage.module.css';
import HeroBanner from './HeroBanner';
import PromoBanners from './PromoBanners';
import FeaturedCategories from './FeaturedCategories';
import NewsletterBanner from './NewsletterBanner';
import RichContent from '@magento/venia-ui/lib/components/RichContent';

const HomePage = props => {
    const { cmsPage } = props;
    const classes = useStyle(defaultClasses);

    const title = cmsPage ? cmsPage.meta_title || cmsPage.title : 'Cardamom Store - Premium Spices & Commodities';
    const metaDescription = cmsPage ? cmsPage.meta_description : '';
    const cmsContent = cmsPage ? cmsPage.content : null;

    return (
        <div className={classes.root}>
            <Title>{title}</Title>
            <Meta name="description" content={metaDescription} />

            <div className={classes.container}>
                {/* Hero Slider */}
                <HeroBanner />

                {/* Trust Badges + Promo Cards */}
                <PromoBanners />

                {/* Shop by Category */}
                <FeaturedCategories />

                {/* CMS Content (Page Builder) */}
                {cmsContent && (
                    <section className={classes.cmsSection}>
                        <RichContent html={cmsContent} />
                    </section>
                )}

                {/* Newsletter */}
                <NewsletterBanner />
            </div>
        </div>
    );
};

export default HomePage;

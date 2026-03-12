import React from 'react';
import { useStyle } from '@magento/venia-ui/lib/classify';
import defaultClasses from './newsletterBanner.module.css';

const NewsletterBanner = () => {
    const classes = useStyle(defaultClasses);

    return (
        <section className={classes.root}>
            <div className={classes.inner}>
                <div className={classes.textContent}>
                    <h2 className={classes.title}>Get Fresh Harvest Updates</h2>
                    <p className={classes.subtitle}>
                        Subscribe for seasonal spice alerts, bulk pricing, and exclusive offers from the cardamom hills.
                    </p>
                </div>
                <form className={classes.form} onSubmit={e => e.preventDefault()}>
                    <input
                        className={classes.input}
                        type="email"
                        placeholder="Enter your email address"
                        aria-label="Email address"
                    />
                    <button className={classes.button} type="submit">
                        Subscribe
                    </button>
                </form>
            </div>
        </section>
    );
};

export default NewsletterBanner;

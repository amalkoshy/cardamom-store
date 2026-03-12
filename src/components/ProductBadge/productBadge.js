import React from 'react';
import { useStyle } from '@magento/venia-ui/lib/classify';
import defaultClasses from './productBadge.module.css';
import useProductBadge from './useProductBadge';

/**
 * ProductBadge Component
 * Displays badges like "New", "Ready to Ship" on products
 * 
 * @param {Object} props
 * @param {Object} props.product - Product data containing price info, created_at, etc.
 * @param {string} props.position - 'top' for NEW badge, 'bottom' for READY TO SHIP
 * @param {Object} props.classes - Optional CSS classes override
 */
const ProductBadge = props => {
    const { product, position = 'top', classes: propClasses } = props;
    const classes = useStyle(defaultClasses, propClasses);
    
    // Get badge data from our custom talon
    const { badges } = useProductBadge({ product });
    
    // Filter badges based on position
    const filteredBadges = badges.filter(badge => {
        if (position === 'top') {
            return badge.type === 'new' || badge.type === 'outOfStock';
        }
        if (position === 'bottom') {
            return badge.type === 'readyToShip';
        }
        return true;
    });
    
    // If no badges to show, render nothing
    if (!filteredBadges || filteredBadges.length === 0) {
        return null;
    }
    
    const containerClass = position === 'bottom' 
        ? classes.badgeContainerBottom 
        : classes.badgeContainer;
    
    return (
        <div className={containerClass}>
            {filteredBadges.map((badge, index) => (
                <span 
                    key={index} 
                    className={`${classes.badge} ${classes[badge.type]}`}
                >
                    {badge.label}
                </span>
            ))}
        </div>
    );
};

export default ProductBadge;

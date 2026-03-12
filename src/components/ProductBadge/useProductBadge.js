import { useMemo } from 'react';

/**
 * useProductBadge Talon
 * Contains the business logic for determining which badges to show
 * 
 * Badge Types:
 * - 'sale': Product has a discount
 * - 'new': Product was added within last 30 days
 * - 'outOfStock': Product is out of stock
 * - 'readyToShip': Product is in stock (ready to ship)
 * 
 * @param {Object} props
 * @param {Object} props.product - Product data
 * @returns {Object} - { badges: Array, priceInfo: Object }
 */
const useProductBadge = props => {
    const { product } = props;
    
    const badges = useMemo(() => {
        if (!product) {
            return [];
        }
        
        const badgeList = [];
        
        // Check for NEW badge (product created within last 30 days)
        if (product.created_at) {
            const createdDate = new Date(product.created_at);
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
            
            if (createdDate > thirtyDaysAgo) {
                badgeList.push({
                    type: 'new',
                    label: 'NEW'
                });
            }
        }
        
        // Check for OUT OF STOCK badge
        if (product.stock_status === 'OUT_OF_STOCK') {
            badgeList.push({
                type: 'outOfStock',
                label: 'OUT OF STOCK'
            });
        }
        
        // Check for READY TO SHIP badge (in stock products)
        if (product.stock_status === 'IN_STOCK') {
            badgeList.push({
                type: 'readyToShip',
                label: 'READY TO SHIP'
            });
        }
        
        return badgeList;
    }, [product]);
    
    // Calculate price info for display
    const priceInfo = useMemo(() => {
        if (!product) {
            return null;
        }
        
        const priceRange = product.price_range;
        const finalPrice = priceRange?.maximum_price?.final_price?.value || 0;
        const regularPrice = priceRange?.maximum_price?.regular_price?.value || finalPrice;
        const currency = priceRange?.maximum_price?.final_price?.currency || 'USD';
        const amountOff = priceRange?.maximum_price?.discount?.amount_off || 0;
        
        const hasDiscount = amountOff > 0;
        const discountPercent = hasDiscount 
            ? Math.round((amountOff / regularPrice) * 100) 
            : 0;
        
        return {
            finalPrice,
            regularPrice,
            currency,
            hasDiscount,
            discountPercent,
            amountOff
        };
    }, [product]);
    
    return {
        badges,
        priceInfo
    };
};

export default useProductBadge;

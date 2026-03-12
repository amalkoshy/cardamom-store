import React from 'react';
import { FormattedMessage, FormattedNumber } from 'react-intl';
import { Info, Heart } from 'react-feather';
import { string, number, shape } from 'prop-types';
import { Link } from 'react-router-dom';
import { UNCONSTRAINED_SIZE_KEY } from '@magento/peregrine/lib/talons/Image/useImage';
import { useGalleryItem } from '@magento/peregrine/lib/talons/Gallery/useGalleryItem';
import resourceUrl from '@magento/peregrine/lib/util/makeUrl';

import { useStyle } from '@magento/venia-ui/lib/classify';
import Image from '@magento/venia-ui/lib/components/Image';
import GalleryItemShimmer from '@magento/venia-ui/lib/components/Gallery/item.shimmer';
import defaultClasses from './galleryItem.module.css';
import WishlistGalleryButton from '@magento/venia-ui/lib/components/Wishlist/AddToListButton';
import AddToCartButton from '@magento/venia-ui/lib/components/Gallery/addToCartButton';

import ProductBadge from '../ProductBadge';
import useProductBadge from '../ProductBadge/useProductBadge';

const IMAGE_WIDTH = 300;
const IMAGE_HEIGHT = 375;

const IMAGE_WIDTHS = new Map()
    .set(640, IMAGE_WIDTH)
    .set(UNCONSTRAINED_SIZE_KEY, 840);

/**
 * Custom GalleryItem with new design layout:
 * - NEW badge (top-left)
 * - Wishlist heart (top-right)
 * - Product image
 * - READY TO SHIP badge
 * - Product name
 * - Price with discount display
 * - Tax/shipping info
 * - EMI info
 */
const GalleryItem = props => {
    const {
        handleLinkClick,
        item,
        itemRef,
        wishlistButtonProps,
        isSupportedProductType
    } = useGalleryItem(props);

    const { storeConfig } = props;
    const productUrlSuffix = storeConfig && storeConfig.product_url_suffix;
    const classes = useStyle(defaultClasses, props.classes);

    if (!item) {
        return <GalleryItemShimmer classes={classes} />;
    }

    const { name, price_range, small_image, url_key, stock_status } = item;
    const { url: smallImageURL } = small_image;
    const productLink = resourceUrl(`/${url_key}${productUrlSuffix || ''}`);

    // Get price info from our talon
    const { priceInfo } = useProductBadge({ product: item });

    const wishlistButton = wishlistButtonProps ? (
        <WishlistGalleryButton {...wishlistButtonProps} classes={{ root: classes.wishlistButton }} />
    ) : null;

    const addButton = isSupportedProductType ? (
        <AddToCartButton item={item} urlSuffix={productUrlSuffix} />
    ) : (
        <div className={classes.unavailableContainer}>
            <Info />
            <p>
                <FormattedMessage
                    id={'galleryItem.unavailableProduct'}
                    defaultMessage={'Currently unavailable for purchase.'}
                />
            </p>
        </div>
    );

    // Price display with discount
    const priceDisplay = priceInfo && (
        <div className={classes.priceContainer}>
            <span className={classes.finalPrice}>
                <FormattedNumber
                    value={priceInfo.finalPrice}
                    style="currency"
                    currency={priceInfo.currency}
                />
            </span>
            {priceInfo.hasDiscount && (
                <>
                    <span className={classes.originalPrice}>
                        <FormattedNumber
                            value={priceInfo.regularPrice}
                            style="currency"
                            currency={priceInfo.currency}
                        />
                    </span>
                    <span className={classes.discountPercent}>
                        {priceInfo.discountPercent}%OFF
                    </span>
                </>
            )}
        </div>
    );

    // Calculate EMI (simple calculation: price / 12 months)
    const emiAmount = priceInfo ? Math.round(priceInfo.finalPrice / 12) : 0;

    return (
        <div data-cy="GalleryItem-root" className={classes.root} ref={itemRef}>
            {/* Image container with badges */}
            <div className={classes.imageWrapper}>
                <Link
                    onClick={handleLinkClick}
                    to={productLink}
                    className={classes.images}
                    data-cy="GalleryItem-imageLink"
                >
                    {/* NEW badge - top left */}
                    <ProductBadge product={item} position="top" />
                    
                    <Image
                        alt={name}
                        classes={{
                            image: classes.image,
                            loaded: classes.imageLoaded,
                            notLoaded: classes.imageNotLoaded,
                            root: classes.imageContainer
                        }}
                        height={IMAGE_HEIGHT}
                        resource={smallImageURL}
                        widths={IMAGE_WIDTHS}
                    />
                </Link>
                
                {/* Wishlist button - top right */}
                <div className={classes.wishlistWrapper}>
                    {wishlistButton}
                </div>
                
                {/* Add to cart on hover */}
                <div className={classes.addToCartWrapper}>
                    {addButton}
                </div>
            </div>

            {/* READY TO SHIP badge */}
            <ProductBadge product={item} position="bottom" />

            {/* Product name */}
            <Link
                onClick={handleLinkClick}
                to={productLink}
                className={classes.name}
                data-cy="GalleryItem-name"
            >
                <span>{name}</span>
            </Link>

            {/* Price with discount */}
            <div data-cy="GalleryItem-price" className={classes.price}>
                {priceDisplay}
            </div>

            {/* Tax and shipping info */}
            <div className={classes.taxInfo}>
                <FormattedMessage
                    id={'galleryItem.taxInfo'}
                    defaultMessage={'Price inclusive of all taxes | Free Shipping'}
                />
            </div>

            {/* EMI info */}
            {priceInfo && priceInfo.finalPrice > 100 && (
                <div className={classes.emiInfo}>
                    <FormattedMessage
                        id={'galleryItem.emiInfo'}
                        defaultMessage={'EMI starts from '}
                    />
                    <FormattedNumber
                        value={emiAmount}
                        style="currency"
                        currency={priceInfo.currency}
                    />
                </div>
            )}
        </div>
    );
};

GalleryItem.propTypes = {
    classes: shape({
        image: string,
        imageLoaded: string,
        imageNotLoaded: string,
        imageContainer: string,
        images: string,
        name: string,
        price: string,
        root: string
    }),
    item: shape({
        id: number.isRequired,
        uid: string.isRequired,
        name: string.isRequired,
        small_image: shape({
            url: string.isRequired
        }),
        stock_status: string.isRequired,
        __typename: string.isRequired,
        url_key: string.isRequired,
        sku: string.isRequired,
        price_range: shape({
            maximum_price: shape({
                final_price: shape({
                    value: number.isRequired,
                    currency: string.isRequired
                }),
                regular_price: shape({
                    value: number.isRequired,
                    currency: string.isRequired
                }).isRequired,
                discount: shape({
                    amount_off: number.isRequired
                }).isRequired
            }).isRequired
        }).isRequired
    }),
    storeConfig: shape({
        magento_wishlist_general_is_enabled: string.isRequired,
        product_url_suffix: string
    })
};

export default GalleryItem;

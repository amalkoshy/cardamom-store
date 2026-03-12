/**
 * Component intercepts for the project.
 * Logo override is handled via webpack alias in webpack.config.js
 */
module.exports = targets => {
    // Logo component override is done via webpack alias configuration
    // See webpack.config.js for the alias:
    // '@magento/venia-ui/lib/components/Logo' -> 'src/components/Logo'
    const targetables = targets.of('@magento/venia-ui').targetables;
      // Add import for our button
    ProductFullDetail.addImport(
        "BuyNowButton from 'src/components/BuyNowButton'"
    );
    /**
     * Insert Buy Now button near Add To Cart.
     * This string match may vary slightly by Venia version.
     * We'll match around the existing Add To Cart button.
     */
    ProductFullDetail.insertAfterSource(
        'defaultMessage="Add to Cart"',
        `
        <div style={{ marginTop: 12 }}>
            <BuyNowButton sku={productDetails.sku} />
        </div>
        `
    );

};

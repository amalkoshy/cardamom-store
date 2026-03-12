/* eslint-disable */
/**
 * Custom interceptors for the project.
 *
 * This project has a section in its package.json:
 *    "pwa-studio": {
 *        "targets": {
 *            "intercept": "./local-intercept.js"
 *        }
 *    }
 *
 * This instructs Buildpack to invoke this file during the intercept phase,
 * as the very last intercept to run.
 *
 * A project can intercept targets from any of its dependencies. In a project
 * with many customizations, this function would tap those targets and add
 * or modify functionality from its dependencies.
 */

function localIntercept(targets) {
    const { Targetables } = require('@magento/pwa-buildpack');
    const path = require('path');
    const targetables = Targetables.using(targets);

    // Override the Header component to use custom Logo
    const HeaderComponent = targetables.reactComponent(
        '@magento/venia-ui/lib/components/Header/header.js'
    );
    HeaderComponent.addImport("CardamomLogo from '@cardamom/Logo'");
    HeaderComponent.replaceJSX('Logo', '<CardamomLogo />');

    // Override the Footer component to use custom Logo
    const FooterComponent = targetables.reactComponent(
        '@magento/venia-ui/lib/components/Footer/footer.js'
    );
    FooterComponent.addImport("CardamomLogo from '@cardamom/Logo'");
    FooterComponent.replaceJSX('Logo', '<CardamomLogo />');

    // Note: ProductBadge is now included directly in our custom GalleryItem component
    // which is loaded via webpack NormalModuleReplacementPlugin in webpack.config.js

    // Register /sso/authenticate route for SSO callback
    targets.of('@magento/venia-ui').routes.tap(routes => {
        routes.push({
            name: 'SsoCallback',
            pattern: '/sso/authenticate',
            exact: true,
            path: path.resolve(__dirname, 'src/components/SsoCallback')
        });
        return routes;
    });
}

module.exports = localIntercept;

import React from 'react';
import { useIntl } from 'react-intl';
import PropTypes from 'prop-types';
import { useStyle } from '@magento/venia-ui/lib/classify';

// Custom Cardamom Store logo
import logo from './cardomom_logo.png';

import defaultClasses from './logo.module.css';

/**
 * Custom Logo component to replace the default Venia logo.
 */
const Logo = props => {
    const classes = useStyle(defaultClasses, props.classes);
    const { formatMessage } = useIntl();

    const title = formatMessage({ id: 'logo.title', defaultMessage: 'Cardamom Store' });

    return (
        <img
            alt={title}
            className={classes.logo}
            src={logo}
            title={title}
        />
    );
};

Logo.propTypes = {
    classes: PropTypes.shape({
        logo: PropTypes.string
    }),
    height: PropTypes.number,
    width: PropTypes.number
};

export default Logo;

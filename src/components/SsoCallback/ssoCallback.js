import React, { useEffect, useState } from 'react';
import { useLocation, useHistory } from 'react-router-dom';
import { useUserContext } from '@magento/peregrine/lib/context/user';
import { useApolloClient } from '@apollo/client';
import gql from 'graphql-tag';

// Use a relative URL so the fetch goes through the UPWARD dev-server proxy
// (which forwards /rest/* to the Magento backend).  Using an absolute
// MAGENTO_BACKEND_URL would point the *browser* directly at the backend port,
// which is only reachable server-side and causes "Failed to fetch".
const SSO_ENDPOINT = '/rest/V1/sso/authenticate';

const GET_CUSTOMER = gql`
    query GetCustomerAfterSso {
        customer {
            email
            firstname
            lastname
        }
    }
`;

const SsoCallback = () => {
    const location  = useLocation();
    const history   = useHistory();
    const [, { setToken, getUserDetails }] = useUserContext();
    const apolloClient = useApolloClient();
    const [error, setError] = useState(null);

    useEffect(() => {
        const params    = new URLSearchParams(location.search);
        const payload   = params.get('payload');
        const signature = params.get('signature');

        if (!payload || !signature) {
            setError('Missing SSO parameters.');
            return;
        }

        // Call the Magento REST endpoint to validate the Laravel-signed payload
        // and get back a Magento customer token.
        fetch(SSO_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ payload, signature })
        })
        .then(res => {
            if (!res.ok) {
                return res.json().then(body => {
                    throw new Error(body.message || 'SSO authentication failed');
                });
            }
            return res.json(); // returns the customer bearer token string
        })
        .then(async token => {
            // Persist the token in localStorage and update Redux (isSignedIn = true)
            await setToken(token);

            // Fetch customer details so the header/account UI updates immediately
            await getUserDetails({
                fetchUserDetails: () =>
                    apolloClient.query({
                        query: GET_CUSTOMER,
                        fetchPolicy: 'network-only',
                        context: {
                            headers: { Authorization: `Bearer ${token}` }
                        }
                    })
            });

            // Redirect to the store homepage
            history.replace('/');
        })
        .catch(err => {
            console.error('SSO error:', err);
            setError(err.message || 'Unable to sign you in. Please try again.');
        });
    }, [location, history, setToken, getUserDetails, apolloClient]);

    if (error) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
                <h2>Sign-in Error</h2>
                <p>{error}</p>
                <a href="/">Go to Store</a>
            </div>
        );
    }

    return (
        <div style={{ textAlign: 'center', padding: '4rem' }}>
            <p>Signing you in…</p>
        </div>
    );
};

export default SsoCallback;
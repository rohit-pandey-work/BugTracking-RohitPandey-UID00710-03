import { SERVER } from '@constant';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query';

/**
 * Type definition for getState function which allow tokens from auth token
 */
type GetState = {
    auth: {
        user: {
            token: string;
        };
    };
};

/**
 * Entry point for accessing server resources
 */
const baseQuery = fetchBaseQuery({
    baseUrl: SERVER.BASE,
    prepareHeaders: (headers, { getState }) => {
        const token = (getState() as GetState).auth.user.token;
        if (token) {
            headers.set('authorization', `Bearer ${token}`);
        }
        return headers;
    },
});

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery,
    endpoints: () => ({}),
});

/**
 * Mapping error codes or error constants to custom error message
 */
export const ERROR_MESSAGE = {
    401: 'Bad Credentials',
    500: 'Internal Server Error',
    GET_USER_ERROR: 'Error in getting the users',
    GET_BUFFER_USERS_ERROR: 'Error in getting the buffer users',
    ACTION_ERROR: 'Failed to update follow status',
} as const;

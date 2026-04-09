export const extractErrorMessage = (error) => {
    // Handle Axios errors
    if (error?.isAxiosError) {
        // Check for server response with error message
        if (error.response?.data?.message) {
            return error.response.data.message;
        }
        // Check for specific error codes
        if (error.code === 'ERR_BAD_REQUEST') {
            return 'Invalid request. Please check your input and try again.';
        }
        if (error.code === 'ERR_NETWORK') {
            return 'Network error. Please check your internet connection.';
        }
        // Return the general error message if no specific message is found
        return error.message || 'An error occurred while processing your request.';
    }

    // Handle other types of errors
    if (error instanceof Error) {
        return error.message;
    }

    // Handle string errors
    if (typeof error === 'string') {
        return error;
    }

    // Default error message
    return 'An unexpected error occurred.';
};
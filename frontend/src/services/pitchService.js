import axios from 'axios';

// Base API URL - adjust according to your backend configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/**
 * Get JWT token from localStorage
 * Assumes token is stored under 'token' key
 */
const getAuthToken = () => {
    return localStorage.getItem('token');
};

/**
 * Create axios instance with default configuration
 */
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

/**
 * Add authorization header to all requests
 * TEMPORARY: Commented out for testing without authentication
 */
apiClient.interceptors.request.use(
    (config) => {
        // TEMPORARY: Commented out for testing without authentication
        // When you have real auth, uncomment these lines:
        // const token = getAuthToken();
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * Generate AI-powered sales pitch
 * @param {Object} pitchData - Pitch generation data
 * @param {string} pitchData.productName - Name of the product
 * @param {string} pitchData.productDescription - Description of the product
 * @param {string} pitchData.customerPersona - Target customer persona
 * @param {string} pitchData.industry - Industry sector
 * @param {string} pitchData.companySize - Size of target company
 * @param {string} pitchData.budgetRange - Budget range of target customer
 * @returns {Promise} API response with generated pitch
 */
export const generatePitch = async (pitchData) => {
    try {
        const response = await apiClient.post('/pitch/generate', pitchData);
        return response.data;
    } catch (error) {
        throw error.response?.data || {
            success: false,
            message: 'Failed to generate pitch. Please try again.'
        };
    }
};

/**
 * Get user's pitch history
 * @returns {Promise} API response with pitch history
 */
export const getPitchHistory = async () => {
    try {
        const response = await apiClient.get('/pitch/history');
        return response.data;
    } catch (error) {
        throw error.response?.data || {
            success: false,
            message: 'Failed to fetch pitch history. Please try again.'
        };
    }
};

export default {
    generatePitch,
    getPitchHistory
};

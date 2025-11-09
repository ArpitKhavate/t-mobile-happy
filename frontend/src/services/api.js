/**
 * API service layer for fetching sentiment data
 */

import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from '../utils/constants';

// Create Axios instance with base URL
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch sentiment data for all states
 * @returns {Promise<Array>} Array of state sentiment objects
 */
export async function fetchStateSentiments() {
  try {
    const response = await api.get(API_ENDPOINTS.STATES);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching state sentiments:', error);
    throw new Error('Failed to fetch state sentiment data');
  }
}

/**
 * Fetch detailed sentiment data for a specific state
 * @param {string} stateCode - Two-letter state code (e.g., "TX")
 * @returns {Promise<Object>} Detailed state sentiment object
 */
export async function fetchStateDetail(stateCode) {
  try {
    const response = await api.get(API_ENDPOINTS.STATE_DETAIL(stateCode));
    return response.data;
  } catch (error) {
    console.error(`Error fetching state detail for ${stateCode}:`, error);
    throw new Error(`Failed to fetch data for state ${stateCode}`);
  }
}

/**
 * Fetch summary statistics across all states
 * @returns {Promise<Object>} Summary statistics object
 */
export async function fetchSummary() {
  try {
    const response = await api.get(API_ENDPOINTS.SUMMARY);
    return response.data;
  } catch (error) {
    console.error('Error fetching summary:', error);
    throw new Error('Failed to fetch summary statistics');
  }
}

/**
 * Regenerate mock data on the backend
 * @returns {Promise<Object>} Regeneration confirmation
 */
export async function regenerateData() {
  try {
    const response = await api.post(API_ENDPOINTS.REGENERATE);
    return response.data;
  } catch (error) {
    console.error('Error regenerating data:', error);
    throw new Error('Failed to regenerate data');
  }
}



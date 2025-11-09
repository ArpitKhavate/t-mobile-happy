/**
 * API configuration and constants
 */

export const API_BASE_URL = 'http://localhost:8000';

export const API_ENDPOINTS = {
  STATES: '/api/sentiment/states',
  STATE_DETAIL: (code) => `/api/sentiment/states/${code}`,
  SUMMARY: '/api/sentiment/summary',
  REGENERATE: '/api/sentiment/regenerate',
};



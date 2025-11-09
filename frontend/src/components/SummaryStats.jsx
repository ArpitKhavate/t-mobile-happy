/**
 * Summary statistics component displaying aggregate metrics
 */

import { useEffect, useState } from 'react';
import { fetchSummary } from '../services/api';

export default function SummaryStats() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadSummary() {
      try {
        setLoading(true);
        const data = await fetchSummary();
        setSummary(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadSummary();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="text-center text-gray-500">Loading statistics...</div>
      </div>
    );
  }

  if (error || !summary) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="text-center text-red-500">Error loading statistics</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Overall Statistics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Tweets */}
        <div className="rounded-lg p-4 border-2" style={{ backgroundColor: '#FDF2F8', borderColor: '#E20074' }}>
          <div className="text-sm text-gray-600 mb-1">Total Tweets Analyzed</div>
          <div className="text-3xl font-bold" style={{ color: '#E20074' }}>
            {summary.total_tweets_analyzed.toLocaleString()}
          </div>
        </div>

        {/* Average Happiness */}
        <div className="rounded-lg p-4 border-2" style={{ backgroundColor: '#FDF2F8', borderColor: '#EC4899' }}>
          <div className="text-sm text-gray-600 mb-1">Average Happiness Score</div>
          <div className="text-3xl font-bold" style={{ color: '#EC4899' }}>
            {summary.average_happiness_score}
          </div>
        </div>

        {/* Happiest State */}
        <div className="rounded-lg p-4 border-2" style={{ backgroundColor: '#FDF2F8', borderColor: '#EC4899' }}>
          <div className="text-sm text-gray-600 mb-1">Happiest State</div>
          <div className="text-xl font-bold" style={{ color: '#EC4899' }}>
            {summary.highest_state.name}
          </div>
          <div className="text-sm text-gray-500">
            Score: {summary.highest_state.score}
          </div>
        </div>

        {/* Least Happy State */}
        <div className="rounded-lg p-4 border-2" style={{ backgroundColor: '#FDF2F8', borderColor: '#B91C1C' }}>
          <div className="text-sm text-gray-600 mb-1">Least Happy State</div>
          <div className="text-xl font-bold" style={{ color: '#B91C1C' }}>
            {summary.lowest_state.name}
          </div>
          <div className="text-sm text-gray-500">
            Score: {summary.lowest_state.score}
          </div>
        </div>

        {/* States Analyzed */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">States Analyzed</div>
          <div className="text-3xl font-bold text-gray-700">
            {summary.states_analyzed}
          </div>
        </div>
      </div>
    </div>
  );
}



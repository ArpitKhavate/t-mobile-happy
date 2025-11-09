/**
 * Main application component
 */

import { useState, useEffect } from 'react';
import { fetchStateSentiments } from './services/api';
import USMap from './components/USMap';
import SummaryStats from './components/SummaryStats';
import Legend from './components/Legend';

function App() {
  const [stateData, setStateData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hoveredState, setHoveredState] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchStateSentiments();
        console.log('Fetched state data:', data);
        console.log(`Received ${data?.length || 0} states`);
        if (data && data.length > 0) {
          console.log('Sample state:', data[0]);
          console.log('Sample state code:', data[0].state_code);
        }
        setStateData(data);
        setLastUpdated(new Date().toLocaleString());
      } catch (err) {
        setError(err.message);
        console.error('Error loading state data:', err);
        console.error('Error details:', err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-700 mb-2">Loading T-Mobile Sentiment Map...</div>
          <div className="text-gray-500">Fetching sentiment data for all states</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center bg-white rounded-lg shadow-md p-8 max-w-md">
          <div className="text-2xl font-bold text-red-600 mb-2">Error Loading Data</div>
          <div className="text-gray-600 mb-4">{error}</div>
          <button
            onClick={() => window.location.reload()}
            className="text-white px-4 py-2 rounded-lg transition font-semibold"
            style={{ backgroundColor: '#E20074' }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#FF0080'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#E20074'}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md border-b-4" style={{ borderColor: '#E20074' }}>
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold mb-2" style={{ color: '#E20074' }}>
            T-Mobile Sentiment Map
          </h1>
          <p className="text-gray-600">
            Customer happiness scores across US states
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Summary Statistics */}
        <SummaryStats />

        {/* Map Container */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Interactive State Map
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Click on any state to view detailed sentiment information
          </p>
          {hoveredState && (
            <div className="mb-4 p-3 rounded-lg border-2" style={{ backgroundColor: '#FDF2F8', borderColor: '#E20074' }}>
              <span className="text-sm text-gray-600">Selected: </span>
              <span className="font-semibold" style={{ color: '#E20074' }}>
                {hoveredState.state_name} ({hoveredState.state_code})
              </span>
            </div>
          )}
          <div className="border-2 border-gray-200 rounded-lg p-4 bg-gray-50">
            <USMap
              stateData={stateData}
              onStateHover={setHoveredState}
              hoveredState={hoveredState}
            />
          </div>
        </div>

        {/* Legend */}
        <Legend />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-8">
        <div className="container mx-auto px-4 py-4">
          <div className="text-center text-gray-600 text-sm">
            {lastUpdated && (
              <p>Data last updated: {lastUpdated}</p>
            )}
            <p className="mt-2">
              T-Mobile Sentiment Analysis Dashboard | Mock Data Visualization
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;



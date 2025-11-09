/**
 * Tooltip component displaying state information on click
 */

export default function StateTooltip({ state, position, onClose }) {
  if (!state) return null;

  const { x, y } = position || { x: 0, y: 0 };
  const score = state.happiness_score;
  
  // T-Mobile brand color scheme: Magenta gradient based on score
  let color;
  if (score < 40) {
    color = '#B91C1C'; // Dark magenta-red
  } else if (score < 60) {
    color = '#E20074'; // T-Mobile magenta
  } else {
    color = '#EC4899'; // Light magenta/pink
  }

  // Determine emoji based on score
  const getEmoji = (score) => {
    if (score >= 70) return '😊';
    if (score >= 55) return '🙂';
    if (score >= 45) return '😐';
    return '😞';
  };

  return (
    <div
      className="fixed bg-white rounded-lg shadow-xl p-4 border-2 z-50 min-w-[280px] max-w-[320px]"
      style={{
        left: `${Math.min(x + 15, window.innerWidth - 340)}px`,
        top: `${Math.max(20, y - 10)}px`,
        borderColor: color,
        borderWidth: '3px',
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Close button */}
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-xl font-bold leading-none"
          aria-label="Close"
        >
          ×
        </button>
      )}
      
      {/* State Name */}
      <div className="flex items-center justify-between mb-3 pr-6">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{state.state_name}</h3>
          <div className="text-sm text-gray-500 font-semibold mt-0.5">
            {state.state_code}
          </div>
        </div>
        <span className="text-2xl">{getEmoji(score)}</span>
      </div>

      {/* Happiness Score - Prominently Displayed */}
      <div 
        className="mb-4 p-3 rounded-lg border-2" 
        style={{ 
          borderColor: color, 
          backgroundColor: score < 40 ? '#FCE7F3' : score < 60 ? '#FDF2F8' : '#FDF2F8',
        }}
      >
        <div className="text-sm text-gray-600 mb-2">Happiness Score</div>
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-full border-2 border-gray-300 flex-shrink-0"
            style={{ backgroundColor: color }}
          ></div>
          <div>
            <span className="text-3xl font-bold" style={{ color }}>
              {score.toFixed(1)}
            </span>
            <span className="text-sm text-gray-500 ml-1">/ 100</span>
          </div>
        </div>
      </div>

      {/* Most Popular Issue - AI Summary - Main Focus */}
      {state.most_popular_issue && (
        <div 
          className="mb-4 p-4 rounded-lg border-2 shadow-sm"
          style={{
            backgroundColor: score < 40 ? '#FCE7F3' : score < 60 ? '#FDF2F8' : '#FDF2F8',
            borderColor: color,
            borderWidth: '2px',
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">🤖</span>
            <div className="text-sm font-bold uppercase tracking-wide" style={{ color }}>
              Main Reason
            </div>
          </div>
          <div className="text-lg font-bold text-gray-900 leading-tight">
            {state.most_popular_issue}
          </div>
        </div>
      )}

      {/* Total Tweets */}
      <div className="mb-3">
        <div className="text-sm text-gray-600 mb-1">Total Tweets Analyzed</div>
        <div className="text-lg font-semibold text-gray-800">
          {state.total_tweets.toLocaleString()}
        </div>
      </div>

      {/* Sentiment Breakdown */}
      <div className="mb-3">
        <div className="text-sm text-gray-600 mb-2">Sentiment Breakdown</div>
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-sm text-green-600">Positive</span>
            <span className="text-sm font-semibold">{state.positive_count}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Neutral</span>
            <span className="text-sm font-semibold">{state.neutral_count}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-red-600">Negative</span>
            <span className="text-sm font-semibold">{state.negative_count}</span>
          </div>
        </div>
      </div>

      {/* Average Sentiment */}
      <div className="pt-2 border-t border-gray-200">
        <div className="text-xs text-gray-500">
          Avg. Sentiment: {state.avg_sentiment > 0 ? '+' : ''}
          {state.avg_sentiment.toFixed(2)}
        </div>
      </div>
    </div>
  );
}



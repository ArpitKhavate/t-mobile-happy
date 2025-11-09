/**
 * Legend component displaying color scale for happiness scores
 * Uses T-Mobile brand colors
 */

// T-Mobile color function for legend
function getTMobileColor(score) {
  if (score < 40) {
    return '#B91C1C'; // Dark magenta-red
  } else if (score < 60) {
    return '#E20074'; // T-Mobile magenta
  } else {
    return '#EC4899'; // Light magenta/pink
  }
}

export default function Legend() {
  // Generate gradient stops with T-Mobile colors
  const gradientStops = [];
  for (let i = 0; i <= 100; i += 5) {
    const color = getTMobileColor(i);
    gradientStops.push(
      <stop key={i} offset={`${i}%`} stopColor={color} />
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mt-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Happiness Score</h3>
      <div className="flex items-center gap-4">
        {/* Gradient Bar */}
        <div className="flex-1 h-8 rounded-md overflow-hidden">
          <svg width="100%" height="100%">
            <defs>
              <linearGradient id="happiness-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                {gradientStops}
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#happiness-gradient)" />
          </svg>
        </div>

        {/* Labels */}
        <div className="flex flex-col gap-1 text-xs text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: getTMobileColor(0) }}></div>
            <span>0</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: getTMobileColor(25) }}></div>
            <span>25</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: getTMobileColor(50) }}></div>
            <span>50</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: getTMobileColor(75) }}></div>
            <span>75</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: getTMobileColor(100) }}></div>
            <span>100</span>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-3 text-xs text-gray-500">
        <div className="flex justify-between">
          <span>Very Negative</span>
          <span>Neutral</span>
          <span>Very Positive</span>
        </div>
      </div>
    </div>
  );
}



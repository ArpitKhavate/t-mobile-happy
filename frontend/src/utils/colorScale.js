/**
 * Color scale utility for converting happiness scores to colors
 */

/**
 * Convert happiness score (0-100) to hex color code
 * @param {number} score - Happiness score from 0 to 100
 * @returns {string} Hex color code
 */
export function getColorFromScore(score) {
  // Clamp score between 0 and 100
  score = Math.max(0, Math.min(100, score));

  // Color stops
  if (score <= 30) {
    // Very Negative: Dark red (#8B0000)
    return '#8B0000';
  } else if (score <= 45) {
    // Negative: Red (#DC2626)
    return '#DC2626';
  } else if (score <= 55) {
    // Neutral: Yellow/Orange (#F59E0B)
    return '#F59E0B';
  } else if (score <= 70) {
    // Positive: Light green (#84CC16)
    return '#84CC16';
  } else {
    // Very Positive: Dark green (#16A34A)
    return '#16A34A';
  }
}

/**
 * Get smooth color interpolation from red to green
 * @param {number} score - Happiness score from 0 to 100
 * @returns {string} Hex color code with smooth interpolation
 */
export function getSmoothColorFromScore(score) {
  score = Math.max(0, Math.min(100, score));

  // Smooth gradient from red (0) to green (100)
  // Red: RGB(220, 38, 38) at score 0
  // Yellow: RGB(255, 200, 0) at score 50
  // Green: RGB(34, 197, 94) at score 100
  
  let r, g, b;
  
  if (score <= 50) {
    // Interpolate from red to yellow
    const ratio = score / 50;
    r = Math.round(220 + (255 - 220) * ratio);
    g = Math.round(38 + (200 - 38) * ratio);
    b = Math.round(38 + (0 - 38) * ratio);
  } else {
    // Interpolate from yellow to green
    const ratio = (score - 50) / 50;
    r = Math.round(255 + (34 - 255) * ratio);
    g = Math.round(200 + (197 - 200) * ratio);
    b = Math.round(0 + (94 - 0) * ratio);
  }

  // Ensure values are within valid range
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));

  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}



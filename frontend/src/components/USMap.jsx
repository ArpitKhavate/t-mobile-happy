/**
 * Interactive US map component using react-simple-maps
 */

import { useState, useMemo, useEffect } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from 'react-simple-maps';
import { geoCentroid } from 'd3-geo';
import { getSmoothColorFromScore } from '../utils/colorScale';
import StateTooltip from './StateTooltip';

const geoUrl = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json';

export default function USMap({ stateData, onStateHover, hoveredState }) {
  const [selectedState, setSelectedState] = useState(null);
  const [clickPosition, setClickPosition] = useState({ x: 0, y: 0 });

  // Create a map of state codes AND names to sentiment data for quick lookup
  const stateDataMap = useMemo(() => {
    const map = {};
    if (stateData && Array.isArray(stateData)) {
      stateData.forEach((state) => {
        if (state && state.state_code && state.state_name) {
          // Map by state code (e.g., "SD")
          map[state.state_code] = state;
          // Also map by state name (e.g., "South Dakota")
          map[state.state_name] = state;
        }
      });
      console.log(`Loaded ${stateData.length} states into map (by code and name)`);
      console.log(`Sample state codes: ${stateData.slice(0, 3).map(s => s.state_code).join(', ')}`);
    } else {
      console.warn('State data is not an array:', stateData);
    }
    return map;
  }, [stateData]);

  const handleStateClick = (geo, event) => {
    // Stop event propagation to prevent closing immediately
    if (event) {
      event.stopPropagation();
    }
    
    // Try both stusps (2-letter code) and name properties
    // The TopoJSON from us-atlas uses 'stusps' for state codes, but sometimes uses full names
    const stateIdentifier = geo.properties.stusps || geo.properties.name;
    const state = stateDataMap[stateIdentifier];
    
    // Debug logging (only log once per unique identifier to avoid spam)
    if (!state && stateIdentifier) {
      const availableKeys = Object.keys(stateDataMap).filter(key => key.length <= 2 || key === stateIdentifier);
      if (availableKeys.length > 0) {
        console.log(`State not found for: "${stateIdentifier}". Available: ${availableKeys.slice(0, 5).join(', ')}`);
      }
    }
    
    if (state) {
      // If clicking the same state, toggle it off
      if (selectedState && (
        selectedState.state_code === stateIdentifier || 
        selectedState.state_name === stateIdentifier
      )) {
        setSelectedState(null);
        if (onStateHover) {
          onStateHover(null);
        }
      } else {
        // Click on a new state
        setSelectedState(state);
        // Get click position for tooltip placement
        // Try to get from event, otherwise use center of viewport
        let clickX = window.innerWidth / 2;
        let clickY = window.innerHeight / 2;
        
        if (event) {
          // Try different event properties
          clickX = event.clientX || event.pageX || (event.nativeEvent && event.nativeEvent.clientX) || clickX;
          clickY = event.clientY || event.pageY || (event.nativeEvent && event.nativeEvent.clientY) || clickY;
        }
        
        setClickPosition({ x: clickX, y: clickY });
        if (onStateHover) {
          onStateHover(state);
        }
      }
    }
  };

  const handleCloseTooltip = () => {
    setSelectedState(null);
    if (onStateHover) {
      onStateHover(null);
    }
  };

  // Close tooltip when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if click is outside the map container and tooltip
      if (selectedState && 
          !event.target.closest('.map-container') && 
          !event.target.closest('.fixed')) {
        setSelectedState(null);
        if (onStateHover) {
          onStateHover(null);
        }
      }
    };

    if (selectedState) {
      // Use a small delay to avoid immediate closing
      const timeoutId = setTimeout(() => {
        document.addEventListener('click', handleClickOutside);
      }, 100);
      
      return () => {
        clearTimeout(timeoutId);
        document.removeEventListener('click', handleClickOutside);
      };
    }
  }, [selectedState, onStateHover]);

  if (!stateData || stateData.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-100 rounded-lg">
        <div className="text-gray-500">Loading map data...</div>
      </div>
    );
  }

  return (
    <div className="relative map-container">
      <ComposableMap
        projection="geoAlbersUsa"
        projectionConfig={{
          scale: 1000,
        }}
        className="w-full h-auto"
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) => (
            <>
              {geographies.map((geo) => {
                // Try both stusps (2-letter code) and name properties
                // The map now supports both codes and names
                const stateIdentifier = geo.properties.stusps || geo.properties.name;
                const state = stateDataMap[stateIdentifier];
                const isSelected = selectedState && (
                  selectedState.state_code === stateIdentifier || 
                  selectedState.state_name === stateIdentifier
                );

                // Default color for states without data
                let fillColor = '#E5E7EB';
                let strokeColor = '#9CA3AF';
                let strokeWidth = 0.5;

                if (state) {
                  const score = state.happiness_score;
                  
                  // T-Mobile brand color scheme: Magenta gradient based on score
                  // Low scores: Dark magenta/red
                  // Medium scores: T-Mobile magenta
                  // High scores: Light magenta/pink
                  if (score < 40) {
                    // Low scores: Dark magenta-red (#B91C1C)
                    fillColor = '#B91C1C'; // Dark magenta-red
                  } else if (score < 60) {
                    // Medium scores: T-Mobile magenta (#E20074)
                    fillColor = '#E20074'; // T-Mobile magenta
                  } else {
                    // High scores: Light magenta/pink (#EC4899)
                    fillColor = '#EC4899'; // Light magenta/pink
                  }
                  
                  strokeColor = isSelected ? '#000000' : '#6B7280'; // T-Mobile black for selected
                  strokeWidth = isSelected ? 3 : 0.5;
                }

                // Calculate hover color - brighter version of the same color
                let hoverFillColor = fillColor;
                if (state) {
                  const score = state.happiness_score;
                  
                  // Brighter versions for hover
                  if (score < 40) {
                    // Bright dark magenta for low scores
                    hoverFillColor = '#DC2626'; // Bright dark magenta
                  } else if (score < 60) {
                    // Bright T-Mobile magenta for medium scores
                    hoverFillColor = '#FF0080'; // Bright magenta
                  } else {
                    // Bright light magenta for high scores
                    hoverFillColor = '#F472B6'; // Bright pink
                  }
                }

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={strokeWidth}
                    style={{
                      default: {
                        outline: 'none',
                        transition: 'all 0.2s ease',
                        cursor: 'pointer',
                      },
                      hover: {
                        outline: 'none',
                        fill: hoverFillColor,
                        stroke: '#1F2937',
                        strokeWidth: 2.5,
                        cursor: 'pointer',
                        opacity: 0.9,
                      },
                      pressed: {
                        outline: 'none',
                        fill: hoverFillColor,
                        stroke: '#1F2937',
                        strokeWidth: 3,
                        opacity: 0.95,
                      },
                    }}
                    onClick={(event) => handleStateClick(geo, event)}
                  />
                );
              })}
              
              {/* State abbreviation labels */}
              {geographies.map((geo) => {
                const stateIdentifier = geo.properties.stusps || geo.properties.name;
                const state = stateDataMap[stateIdentifier];
                
                if (!state) return null;
                
                // Use d3-geo's centroid function for accurate positioning
                let centroid;
                try {
                  centroid = geoCentroid(geo);
                } catch (e) {
                  // Fallback if centroid calculation fails
                  return null;
                }
                
                // Determine text color based on state color (T-Mobile scheme)
                const score = state.happiness_score;
                let stateColor;
                if (score < 40) {
                  stateColor = '#B91C1C'; // Dark magenta-red
                } else if (score < 60) {
                  stateColor = '#E20074'; // T-Mobile magenta
                } else {
                  stateColor = '#EC4899'; // Light magenta/pink
                }
                // Calculate brightness to determine if text should be dark or light
                const r = parseInt(stateColor.slice(1, 3), 16);
                const g = parseInt(stateColor.slice(3, 5), 16);
                const b = parseInt(stateColor.slice(5, 7), 16);
                const brightness = (r * 299 + g * 587 + b * 114) / 1000;
                const textColor = brightness > 128 ? '#1F2937' : '#FFFFFF';
                
                return (
                  <Marker key={`label-${geo.rsmKey}`} coordinates={centroid}>
                    <text
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="bold"
                      fill={textColor}
                      style={{
                        pointerEvents: 'none',
                        userSelect: 'none',
                        textShadow: brightness > 128 
                          ? '1px 1px 3px rgba(255,255,255,0.9), -1px -1px 3px rgba(255,255,255,0.9)' 
                          : '1px 1px 3px rgba(0,0,0,0.9), -1px -1px 3px rgba(0,0,0,0.9)',
                      }}
                    >
                      {state?.state_code || stateIdentifier}
                    </text>
                  </Marker>
                );
              })}
            </>
          )}
        </Geographies>
      </ComposableMap>

      {/* Tooltip - shown on click */}
      {selectedState && (
        <StateTooltip 
          state={selectedState} 
          position={clickPosition}
          onClose={handleCloseTooltip}
        />
      )}
    </div>
  );
}


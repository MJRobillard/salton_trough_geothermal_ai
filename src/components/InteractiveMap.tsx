'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Thermometer, AlertTriangle, Zap } from 'lucide-react';

interface MapPoint {
  id: string;
  type: 'thermal' | 'seismic' | 'mineral' | 'infrastructure';
  coordinates: [number, number];
  properties: {
    temperature?: number;
    category?: string;
    risk_level?: string;
    mineral_type?: string;
    description: string;
  };
}

interface InteractiveMapProps {
  data?: {
    thermal_points?: MapPoint[];
    seismic_zones?: any[];
    mineral_sites?: MapPoint[];
  };
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({ data }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [selectedPoint, setSelectedPoint] = useState<MapPoint | null>(null);
  const [activeLayer, setActiveLayer] = useState<'thermal' | 'seismic' | 'mineral'>('thermal');

  // Salton Sea region coordinates (approximate)
  const saltonSeaBounds = {
    north: 33.5,
    south: 33.0,
    east: -115.5,
    west: -116.0
  };

  const getPointColor = (type: string, value?: number) => {
    switch (type) {
      case 'thermal':
        if (!value) return '#3B82F6';
        if (value < 20) return '#10B981'; // Green for cool
        if (value < 30) return '#F59E0B'; // Yellow for moderate
        return '#EF4444'; // Red for hot
      case 'seismic':
        return '#EF4444'; // Red for seismic
      case 'mineral':
        return '#8B5CF6'; // Purple for minerals
      default:
        return '#6B7280';
    }
  };

  const getPointIcon = (type: string) => {
    switch (type) {
      case 'thermal':
        return <Thermometer className="h-4 w-4" />;
      case 'seismic':
        return <AlertTriangle className="h-4 w-4" />;
      case 'mineral':
        return <Zap className="h-4 w-4" />;
      default:
        return <MapPin className="h-4 w-4" />;
    }
  };

  // Generate sample data points for demonstration
  const generateSampleData = (): MapPoint[] => {
    const points: MapPoint[] = [];
    
    // Thermal points
    for (let i = 0; i < 15; i++) {
      const lat = saltonSeaBounds.south + Math.random() * (saltonSeaBounds.north - saltonSeaBounds.south);
      const lng = saltonSeaBounds.west + Math.random() * (saltonSeaBounds.east - saltonSeaBounds.west);
      const temperature = 15 + Math.random() * 35; // 15-50°C
      
      points.push({
        id: `thermal-${i}`,
        type: 'thermal',
        coordinates: [lng, lat],
        properties: {
          temperature,
          category: temperature < 20 ? 'Cool' : temperature < 30 ? 'Moderate' : 'Hot',
          description: `Thermal monitoring point with ${temperature.toFixed(1)}°C`
        }
      });
    }

    // Seismic points
    for (let i = 0; i < 8; i++) {
      const lat = saltonSeaBounds.south + Math.random() * (saltonSeaBounds.north - saltonSeaBounds.south);
      const lng = saltonSeaBounds.west + Math.random() * (saltonSeaBounds.east - saltonSeaBounds.west);
      
      points.push({
        id: `seismic-${i}`,
        type: 'seismic',
        coordinates: [lng, lat],
        properties: {
          risk_level: Math.random() > 0.5 ? 'High' : 'Medium',
          description: 'Seismic monitoring station'
        }
      });
    }

    // Mineral points
    for (let i = 0; i < 12; i++) {
      const lat = saltonSeaBounds.south + Math.random() * (saltonSeaBounds.north - saltonSeaBounds.south);
      const lng = saltonSeaBounds.west + Math.random() * (saltonSeaBounds.east - saltonSeaBounds.west);
      const minerals = ['Lithium', 'Boron', 'Potassium', 'Sodium'];
      
      points.push({
        id: `mineral-${i}`,
        type: 'mineral',
        coordinates: [lng, lat],
        properties: {
          mineral_type: minerals[Math.floor(Math.random() * minerals.length)],
          description: `Mineral extraction site`
        }
      });
    }

    return points;
  };

  const sampleData = generateSampleData();
  const filteredData = sampleData.filter(point => point.type === activeLayer);

  const handlePointClick = (point: MapPoint) => {
    setSelectedPoint(point);
  };

  const closePopup = () => {
    setSelectedPoint(null);
  };

  return (
    <div className="relative w-full h-96 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg border">
      {/* Map Controls */}
      <div className="absolute top-4 left-4 z-10 bg-white rounded-lg shadow-lg p-2">
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveLayer('thermal')}
            className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
              activeLayer === 'thermal' 
                ? 'bg-blue-100 text-blue-800' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Thermal
          </button>
          <button
            onClick={() => setActiveLayer('seismic')}
            className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
              activeLayer === 'seismic' 
                ? 'bg-red-100 text-red-800' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Seismic
          </button>
          <button
            onClick={() => setActiveLayer('mineral')}
            className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
              activeLayer === 'mineral' 
                ? 'bg-purple-100 text-purple-800' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Minerals
          </button>
        </div>
      </div>

      {/* Map Area */}
      <div ref={mapRef} className="w-full h-full relative overflow-hidden">
        {/* Background Map */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100 opacity-30"></div>
        
        {/* Salton Sea Outline */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-64 h-32 bg-blue-200 rounded-full opacity-20"></div>
        </div>

        {/* Data Points */}
        {filteredData.map((point) => {
          const [lng, lat] = point.coordinates;
          const normalizedLng = ((lng - saltonSeaBounds.west) / (saltonSeaBounds.east - saltonSeaBounds.west)) * 100;
          const normalizedLat = ((lat - saltonSeaBounds.south) / (saltonSeaBounds.north - saltonSeaBounds.south)) * 100;
          
          return (
            <div
              key={point.id}
              className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200 hover:scale-110"
              style={{
                left: `${normalizedLng}%`,
                top: `${normalizedLat}%`,
              }}
              onClick={() => handlePointClick(point)}
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-white shadow-lg"
                style={{
                  backgroundColor: getPointColor(point.type, point.properties.temperature)
                }}
              >
                {getPointIcon(point.type)}
              </div>
            </div>
          );
        })}

        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-3">
          <h4 className="text-sm font-medium mb-2">Legend</h4>
          <div className="space-y-2 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>Cool ( below 20°C)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span>Moderate (20-30°C)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span>Hot ( greater 30°C)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
              <span>Mineral Sites</span>
            </div>
          </div>
        </div>
      </div>

      {/* Popup */}
      {selectedPoint && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
          <div className="bg-white rounded-lg shadow-xl p-4 max-w-sm">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-lg capitalize">{selectedPoint.type} Point</h3>
              <button
                onClick={closePopup}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            <div className="space-y-2 text-sm">
              {selectedPoint.properties.temperature && (
                <div className="flex justify-between">
                  <span>Temperature:</span>
                  <span className="font-medium">{selectedPoint.properties.temperature.toFixed(1)}°C</span>
                </div>
              )}
              {selectedPoint.properties.category && (
                <div className="flex justify-between">
                  <span>Category:</span>
                  <span className="font-medium">{selectedPoint.properties.category}</span>
                </div>
              )}
              {selectedPoint.properties.risk_level && (
                <div className="flex justify-between">
                  <span>Risk Level:</span>
                  <span className="font-medium">{selectedPoint.properties.risk_level}</span>
                </div>
              )}
              {selectedPoint.properties.mineral_type && (
                <div className="flex justify-between">
                  <span>Mineral:</span>
                  <span className="font-medium">{selectedPoint.properties.mineral_type}</span>
                </div>
              )}
              <div className="pt-2 border-t">
                <p className="text-gray-600">{selectedPoint.properties.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Overlay for popup background */}
      {selectedPoint && (
        <div 
          className="absolute inset-0 bg-black bg-opacity-25 z-10"
          onClick={closePopup}
        ></div>
      )}
    </div>
  );
};

export default InteractiveMap; 
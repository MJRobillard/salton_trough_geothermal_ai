'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Thermometer, 
  MapPin, 
  Zap, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Info
} from 'lucide-react';

// Dynamically import the map component to avoid SSR issues
const InteractiveMap = dynamic(() => import('@/components/InteractiveMap'), {
  ssr: false,
  loading: () => <div className="w-full h-96 bg-gray-100 animate-pulse rounded-lg" />
});

interface InvestmentMetrics {
  overview: {
    region: string;
    location: string;
    total_area: string;
    primary_industries: string[];
  };
  thermal_analysis: {
    temperature_data: any;
    data_coverage: any;
    measurement_quality: any;
    lst_statistics: any;
    hytes_datasets: number;
  };
  geophysical_analysis: {
    mineral_data: any;
    seismic_data: any;
    geological_data: any;
    seismic_zones: number;
    som_datasets: number;
  };
  mineral_resources: {
    opal_information: {
      detected: boolean;
      data_source: string;
      abundance_score: number;
      economic_value: number;
      extraction_difficulty: number;
      ai_development_impact: number;
      description: string;
    };
    other_minerals: string[];
    data_quality: string;
  };
  data_availability: {
    thermal_data: any;
    geophysical_data: any;
  };
  regional_features: {
    fault_systems: string[];
    geothermal_features: string;
    mineral_deposits: string;
    environmental_conditions: string;
  };
}

export default function SaltonSeaDashboard() {
  const [metrics, setMetrics] = useState<InvestmentMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/investment-metrics');
        if (!response.ok) {
          throw new Error('Failed to fetch investment metrics');
        }
        const data = await response.json();
        setMetrics(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-48 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Data</h2>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!metrics) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Salton Sea Investment Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Comprehensive analysis of geothermal and mineral investment opportunities
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {metrics.overview.location}
              </Badge>
              <Badge variant="outline" className="flex items-center gap-2">
                <Thermometer className="h-4 w-4" />
                Geothermal Region
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="thermal">Thermal Analysis</TabsTrigger>
            <TabsTrigger value="geophysical">Geophysical</TabsTrigger>
            <TabsTrigger value="opportunities">Investment Opportunities</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Temperature Data</CardTitle>
                  <Thermometer className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {metrics.thermal_analysis.measurement_quality.lst_quality.temperature_range.mean?.toFixed(1) || 'N/A'}°C
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Average Land Surface Temperature
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Seismic Zones</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metrics.geophysical_analysis.seismic_zones}</div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Active seismic zones mapped
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Mineral Resources</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metrics.mineral_resources.other_minerals.length + 1}</div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Including Opal (most valuable)
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Data Coverage</CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {metrics.data_availability.thermal_data.lst_available && metrics.data_availability.geophysical_data.seismic_available ? 'Complete' : 'Partial'}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Thermal & Geophysical data available
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Opal Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5" />
                  Opal Mineral Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Opal Characteristics</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Abundance Score:</span>
                        <span className="font-medium">{metrics.mineral_resources.opal_information.abundance_score}/100</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Economic Value:</span>
                        <span className="font-medium">{metrics.mineral_resources.opal_information.economic_value}/100</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Extraction Difficulty:</span>
                        <span className="font-medium">{metrics.mineral_resources.opal_information.extraction_difficulty}/100</span>
                      </div>
                      <div className="flex justify-between">
                        <span>AI Development Impact:</span>
                        <span className="font-medium">{metrics.mineral_resources.opal_information.ai_development_impact}/100</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Description</h4>
                    <p className="text-sm text-gray-600">
                      {metrics.mineral_resources.opal_information.description}
                    </p>
                    <div className="mt-3">
                      <h5 className="font-medium mb-1">Other Detected Minerals:</h5>
                      <div className="flex flex-wrap gap-1">
                        {metrics.mineral_resources.other_minerals.map((mineral, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {mineral}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Interactive Map */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Regional Analysis Map
                </CardTitle>
              </CardHeader>
              <CardContent>
                <InteractiveMap />
              </CardContent>
            </Card>

            {/* Region Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Region Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg">{metrics.overview.region}</h3>
                    <p className="text-gray-600">{metrics.overview.location}</p>
                    <p className="text-sm text-gray-500 mt-1">Area: {metrics.overview.total_area}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Primary Industries</h4>
                    <div className="flex flex-wrap gap-2">
                      {metrics.overview.primary_industries.map((industry, index) => (
                        <Badge key={index} variant="secondary">
                          {industry}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Regional Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium mb-2">Fault Systems</h4>
                      <div className="flex flex-wrap gap-1">
                        {metrics.regional_features.fault_systems.map((fault, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {fault}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Geothermal Features</h4>
                      <p className="text-sm text-gray-600">{metrics.regional_features.geothermal_features}</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Mineral Deposits</h4>
                      <p className="text-sm text-gray-600">{metrics.regional_features.mineral_deposits}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="thermal" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Temperature Data Analysis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Average Temperature</span>
                      <span className="text-sm font-bold">
                        {metrics.thermal_analysis.measurement_quality.lst_quality.temperature_range.mean?.toFixed(1) || 'N/A'}°C
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">
                      Range: {metrics.thermal_analysis.measurement_quality.lst_quality.temperature_range.min?.toFixed(1) || 'N/A'}°C - {metrics.thermal_analysis.measurement_quality.lst_quality.temperature_range.max?.toFixed(1) || 'N/A'}°C
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Temperature Zones</h4>
                    <div className="space-y-2">
                      {metrics.thermal_analysis.temperature_data.temperature_ranges?.map((zone: { category: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; avg_temp: number; percentage: number; }, index: React.Key | null | undefined) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                          <div>
                            <p className="font-medium text-sm">{zone.category}</p>
                            <p className="text-xs text-gray-600">{zone.avg_temp.toFixed(1)}°C avg</p>
                          </div>
                          <Badge variant="outline" className="text-xs">{zone.percentage.toFixed(1)}%</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Data Coverage</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">LST Data Available</span>
                      <Badge variant={metrics.thermal_analysis.data_coverage.lst_available ? "default" : "destructive"}>
                        {metrics.thermal_analysis.data_coverage.lst_available ? "Yes" : "No"}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">HyTES Datasets</span>
                      <Badge variant="outline">{metrics.thermal_analysis.hytes_datasets}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Data Quality</span>
                      <Badge variant={metrics.thermal_analysis.data_coverage.data_quality_indicators.lst_complete ? "default" : "destructive"}>
                        {metrics.thermal_analysis.data_coverage.data_quality_indicators.lst_complete ? "Complete" : "Incomplete"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="geophysical" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Mineral Resources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Detected Minerals</h4>
                    <div className="flex flex-wrap gap-1">
                      {metrics.geophysical_analysis.mineral_data.detected_minerals?.map((mineral: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined, index: React.Key | null | undefined) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {mineral}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Data Quality</h4>
                    <p className="text-sm text-gray-600">{metrics.geophysical_analysis.mineral_data.data_quality}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Seismic Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Seismic Zones</span>
                      <Badge variant="outline">{metrics.geophysical_analysis.seismic_zones}</Badge>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Fault Systems</h4>
                      <div className="flex flex-wrap gap-1">
                        {metrics.geophysical_analysis.seismic_data.fault_systems_identified?.map((fault: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined, index: React.Key | null | undefined) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {fault}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Monitoring Status</h4>
                      <p className="text-sm text-gray-600">{metrics.geophysical_analysis.seismic_data.monitoring_status}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="opportunities" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Data Availability</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Thermal Data</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">LST Available</span>
                          <Badge variant={metrics.data_availability.thermal_data.lst_available ? "default" : "destructive"}>
                            {metrics.data_availability.thermal_data.lst_available ? "Yes" : "No"}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">HyTES Available</span>
                          <Badge variant={metrics.data_availability.thermal_data.hytes_available ? "default" : "destructive"}>
                            {metrics.data_availability.thermal_data.hytes_available ? "Yes" : "No"}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Geophysical Data</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Seismic Available</span>
                          <Badge variant={metrics.data_availability.geophysical_data.seismic_available ? "default" : "destructive"}>
                            {metrics.data_availability.geophysical_data.seismic_available ? "Yes" : "No"}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Mineral Available</span>
                          <Badge variant={metrics.data_availability.geophysical_data.mineral_available ? "default" : "destructive"}>
                            {metrics.data_availability.geophysical_data.mineral_available ? "Yes" : "No"}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">SOM Available</span>
                          <Badge variant={metrics.data_availability.geophysical_data.som_available ? "default" : "destructive"}>
                            {metrics.data_availability.geophysical_data.som_available ? "Yes" : "No"}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Regional Conditions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium mb-1">Environmental Conditions</h4>
                      <p className="text-sm text-gray-600">{metrics.regional_features.environmental_conditions}</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Geothermal Features</h4>
                      <p className="text-sm text-gray-600">{metrics.regional_features.geothermal_features}</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Mineral Deposits</h4>
                      <p className="text-sm text-gray-600">{metrics.regional_features.mineral_deposits}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

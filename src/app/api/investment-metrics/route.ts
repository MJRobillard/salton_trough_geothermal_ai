import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    // Try to load processed data from the data processing pipeline
    const processedDataPath = path.join(process.cwd(), '..', 'processed_data', 'metadata', 'investment_metrics.json');
    
    if (fs.existsSync(processedDataPath)) {
      const data = fs.readFileSync(processedDataPath, 'utf8');
      const metrics = JSON.parse(data);
      return NextResponse.json(metrics);
    }

    // Fallback to sample data if processed data doesn't exist
    const sampleMetrics = {
      overview: {
        region: 'Salton Sea Geothermal Region',
        location: 'Imperial Valley, California',
        total_area: 'Approximately 1,000 km²',
        primary_industries: [
          'Geothermal Energy',
          'Mineral Extraction',
          'Data Centers',
          'Renewable Energy'
        ]
      },
      thermal_analysis: {
        efficiency_score: 65.2,
        cooling_requirements: {
          low_cooling_needed: 25.5,
          moderate_cooling_needed: 45.2,
          high_cooling_needed: 20.1,
          critical_cooling_needed: 9.2
        },
        development_zones: [
          {
            zone: 'Low (15-25°C)',
            avg_temperature: 22.3,
            area_percentage: 45.2,
            suitability_score: 78.5,
            recommendation: 'Optimal for development'
          },
          {
            zone: 'Moderate (25-35°C)',
            avg_temperature: 28.7,
            area_percentage: 35.1,
            suitability_score: 65.2,
            recommendation: 'Good for development with cooling'
          }
        ],
        recommendation: 'Good location with moderate cooling requirements'
      },
      geophysical_analysis: {
        mineral_resources: {
          data_availability: 'Available',
          processing_level: 'Processed',
          potential_resources: [
            'Lithium',
            'Boron',
            'Potassium',
            'Sodium',
            'Calcium',
            'Magnesium'
          ],
          recommendation: 'High potential for mineral extraction and processing'
        },
        seismic_risk: {
          seismic_zones_detected: 3,
          risk_level: 'High',
          primary_concerns: [
            'Brawley Seismic Zone',
            'San Andreas Fault proximity',
            'Active fault systems'
          ],
          mitigation_strategies: [
            'Seismic-resistant construction',
            'Real-time monitoring systems',
            'Emergency response planning'
          ],
          recommendation: 'Implement comprehensive seismic protection measures'
        },
        geological_stability: {
          stability_score: 60.0,
          risk_factors: [
            'Active seismic zones',
            'Fault system complexity',
            'Geological variability'
          ],
          stability_indicators: [
            'Well-mapped geological features',
            'Comprehensive monitoring data',
            'Detailed mineral analysis'
          ],
          recommendation: 'Good conditions with moderate risk mitigation needed'
        },
        stability_score: 60.0
      },
      investment_opportunities: [
        {
          category: 'Geothermal Energy',
          potential: 'High',
          description: 'Abundant geothermal resources with proven extraction capabilities',
          estimated_capacity: '1,000+ MW potential',
          investment_required: '$2-5 billion'
        },
        {
          category: 'Mineral Extraction',
          potential: 'High',
          description: 'Rich lithium, boron, and other critical minerals',
          estimated_value: '$10-50 billion',
          investment_required: '$1-3 billion'
        },
        {
          category: 'Data Centers',
          potential: 'Moderate',
          description: 'Cool climate and renewable energy availability',
          estimated_capacity: '500+ MW data center capacity',
          investment_required: '$3-8 billion'
        },
        {
          category: 'Renewable Energy Hub',
          potential: 'Very High',
          description: 'Integration of geothermal, solar, and energy storage',
          estimated_capacity: '2,000+ MW renewable capacity',
          investment_required: '$5-15 billion'
        }
      ],
      risk_factors: [
        {
          factor: 'Seismic Activity',
          level: 'High',
          mitigation: 'Seismic-resistant construction and monitoring systems'
        },
        {
          factor: 'Environmental Regulations',
          level: 'Medium',
          mitigation: 'Comprehensive environmental impact assessments'
        },
        {
          factor: 'Infrastructure Development',
          level: 'Medium',
          mitigation: 'Phased development with robust infrastructure planning'
        }
      ],
      recommendations: [
        'Focus on geothermal energy development as primary investment',
        'Implement comprehensive seismic monitoring and protection measures',
        'Develop mineral extraction facilities with environmental safeguards',
        'Create integrated renewable energy hub with storage capabilities',
        'Establish data center facilities in cooler zones',
        'Invest in infrastructure development and workforce training'
      ]
    };

    return NextResponse.json(sampleMetrics);
  } catch (error) {
    console.error('Error loading investment metrics:', error);
    return NextResponse.json(
      { error: 'Failed to load investment metrics' },
      { status: 500 }
    );
  }
} 
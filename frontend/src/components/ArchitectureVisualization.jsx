import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

export const ArchitectureVisualization = () => {
  const layers = [
    {
      title: 'Frontend Layer',
      tech: 'Next.js / React',
      color: 'primary',
      features: [
        'Secure Image Upload',
        'Real-time Progress',
        'Visual Comparison',
        'Voice Input Interface',
        'AI Chatbot UI'
      ]
    },
    {
      title: 'API & Orchestration',
      tech: 'FastAPI',
      color: 'accent',
      features: [
        'REST API Gateway',
        'Async Processing',
        'Rate Limiting',
        'JWT Authentication',
        'Background Tasks'
      ]
    },
    {
      title: 'Core AI Algorithms',
      tech: 'Research-Level ML',
      color: 'neon-cyan',
      features: [
        'Adaptive Face Encoding',
        'Identity Conflict Estimator',
        'Latent ID Decomposition',
        'Face Reconstruction (GAN)',
        'Explainable Attribution'
      ]
    },
    {
      title: 'Data & Storage',
      tech: 'MongoDB + GridFS',
      color: 'secondary',
      features: [
        'Forensic Records',
        'Image Storage',
        'Metadata Versioning',
        'Audit Logs',
        'Hash Integrity'
      ]
    },
    {
      title: 'Intelligence Layer',
      tech: 'AI Chatbot + Voice',
      color: 'accent',
      features: [
        'Natural Language QA',
        'Algorithm Explanations',
        'Speech-to-Text',
        'Text-to-Speech',
        'Multilingual Support'
      ]
    },
    {
      title: 'Security & Trust',
      tech: 'Zero-Trust Architecture',
      color: 'destructive',
      features: [
        'End-to-End Encryption',
        'AI Decision Logging',
        'Legal Compliance',
        'Fail-safe Detection',
        'Access Control'
      ]
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-primary/10 text-primary border-primary/20">
            System Architecture
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-display font-bold">
            Enterprise-Grade{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Layered Architecture
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Vertically integrated AI system combining novel algorithms, 
            robust infrastructure, and explainable intelligence
          </p>
        </div>

        {/* Vertical Architecture Visualization */}
        <div className="max-w-4xl mx-auto space-y-6">
          {layers.map((layer, index) => (
            <div 
              key={index}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Card className="bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    {/* Left side */}
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-3">
                        <div className={`w-12 h-12 rounded-lg bg-${layer.color}/10 border border-${layer.color}/30 flex items-center justify-center text-${layer.color} font-display font-bold text-xl group-hover:scale-110 transition-transform`}>
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="text-xl font-display font-semibold text-foreground">
                            {layer.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">{layer.tech}</p>
                        </div>
                      </div>
                    </div>

                    {/* Right side - Features */}
                    <div className="flex-1">
                      <div className="flex flex-wrap gap-2">
                        {layer.features.map((feature, idx) => (
                          <Badge 
                            key={idx} 
                            variant="outline"
                            className="border-border/50 bg-background/50 text-xs"
                          >
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Connection line */}
              {index < layers.length - 1 && (
                <div className="flex justify-center py-2">
                  <div className="w-0.5 h-8 bg-gradient-to-b from-primary via-accent to-primary opacity-50"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Data Flow Indicator */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-border">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <span className="text-sm text-muted-foreground">Real-time data flow across all layers</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureVisualization;

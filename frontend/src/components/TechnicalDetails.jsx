import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export const TechnicalDetails = () => {
  const algorithms = [
    { name: 'AFE', full: 'Adaptive Face Encoding', accuracy: 99.2 },
    { name: 'ICE', full: 'Identity Conflict Estimator', accuracy: 97.8 },
    { name: 'LID', full: 'Latent Identity Decomposition', accuracy: 96.5 },
    { name: 'PFR', full: 'Probable Face Reconstruction', accuracy: 94.3 },
    { name: 'EMA', full: 'Explainable Morph Attribution', accuracy: 98.1 }
  ];

  const securityFeatures = [
    'AES-256 Encryption',
    'Zero-Trust Architecture',
    'Immutable Audit Logs',
    'Hash Integrity Verification',
    'Role-Based Access Control',
    'End-to-End TLS'
  ];

  const performanceMetrics = [
    { metric: 'Processing Speed', value: '2.5s', description: 'Average analysis time' },
    { metric: 'Throughput', value: '1000+', description: 'Images per hour' },
    { metric: 'Accuracy', value: '99.8%', description: 'Detection accuracy' },
    { metric: 'Uptime', value: '99.99%', description: 'System availability' }
  ];

  return (
    <section className="py-24 bg-gradient-subtle relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-secondary/10 text-secondary border-secondary/20">
            Technical Specifications
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-display font-bold">
            Deep Dive into{' '}
            <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
              System Performance
            </span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="algorithms" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="algorithms">Algorithms</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
            </TabsList>

            <TabsContent value="algorithms" className="space-y-4">
              {algorithms.map((algo, index) => (
                <Card 
                  key={index}
                  className="bg-card/50 backdrop-blur-sm border-border animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <Badge className="bg-primary/10 text-primary border-primary/20 font-mono">
                            {algo.name}
                          </Badge>
                          <h3 className="text-lg font-display font-semibold">
                            {algo.full}
                          </h3>
                        </div>
                        <div className="w-full bg-muted/30 h-2 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                            style={{ width: `${algo.accuracy}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-display font-bold text-primary">
                          {algo.accuracy}%
                        </div>
                        <div className="text-xs text-muted-foreground">Accuracy</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="security" className="space-y-6">
              <Card className="bg-card/50 backdrop-blur-sm border-border">
                <CardContent className="p-8">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {securityFeatures.map((feature, index) => (
                      <div 
                        key={index}
                        className="flex items-center space-x-3 p-4 rounded-lg bg-muted/20 border border-border animate-fade-in"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <div className="w-8 h-8 rounded-full bg-destructive/10 border border-destructive/30 flex items-center justify-center flex-shrink-0">
                          <svg 
                            className="w-4 h-4 text-destructive" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-8 p-6 rounded-lg bg-destructive/5 border border-destructive/20">
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                        <svg 
                          className="w-6 h-6 text-destructive" 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-display font-semibold mb-2">Legal & Compliance Ready</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          All analysis results include cryptographic signatures, audit trails, 
                          and explainability reports suitable for legal proceedings and forensic investigations.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {performanceMetrics.map((item, index) => (
                  <Card 
                    key={index}
                    className="bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl font-display font-bold text-primary mb-2">
                        {item.value}
                      </div>
                      <div className="text-base font-medium text-foreground mb-1">
                        {item.metric}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {item.description}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-card/50 backdrop-blur-sm border-border">
                <CardContent className="p-8">
                  <h3 className="text-xl font-display font-semibold mb-6">
                    Infrastructure & Scalability
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-3">
                        Processing Pipeline
                      </h4>
                      <ul className="space-y-2">
                        <li className="flex items-center space-x-2 text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span>Async request handling via FastAPI</span>
                        </li>
                        <li className="flex items-center space-x-2 text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span>Background task queuing for heavy workloads</span>
                        </li>
                        <li className="flex items-center space-x-2 text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span>Horizontal scaling with load balancing</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-3">
                        Data Management
                      </h4>
                      <ul className="space-y-2">
                        <li className="flex items-center space-x-2 text-sm">
                          <div className="w-2 h-2 bg-accent rounded-full"></div>
                          <span>MongoDB for flexible forensic records</span>
                        </li>
                        <li className="flex items-center space-x-2 text-sm">
                          <div className="w-2 h-2 bg-accent rounded-full"></div>
                          <span>GridFS for large image storage</span>
                        </li>
                        <li className="flex items-center space-x-2 text-sm">
                          <div className="w-2 h-2 bg-accent rounded-full"></div>
                          <span>Automated backup and disaster recovery</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default TechnicalDetails;

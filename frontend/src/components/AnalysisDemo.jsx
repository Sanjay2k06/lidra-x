import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { toast } from 'sonner';

export const AnalysisDemo = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState(null);

  const mockAnalysis = () => {
    setAnalyzing(true);
    setProgress(0);
    setResults(null);

    // Simulate progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Show results after 2.5s
    setTimeout(() => {
      setAnalyzing(false);
      setResults({
        isMorphed: true,
        confidence: 94.7,
        identityCount: 2,
        identityRatios: [
          { id: 'Identity A', ratio: 65, color: 'primary' },
          { id: 'Identity B', ratio: 35, color: 'accent' }
        ],
        metrics: {
          conflictScore: 87.3,
          reconstructionQuality: 91.2,
          explainabilityIndex: 96.5
        }
      });
      toast.success('Analysis Complete', {
        description: 'Morphed image detected with high confidence'
      });
    }, 2500);
  };

  const handleUpload = () => {
    toast.info('File Upload', {
      description: 'In production, this would upload an image for analysis'
    });
    mockAnalysis();
  };

  return (
    <section className="py-24 bg-gradient-subtle relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-4">
          <Badge className="bg-accent/10 text-accent border-accent/20">
            Live Demo
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-display font-bold">
            See{' '}
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              LIDRA-X
            </span>
            {' '}in Action
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload a facial image to detect morphing, decompose identities, and reconstruct original faces
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Upload Section */}
            <Card className="bg-card/50 backdrop-blur-sm border-border">
              <CardHeader>
                <CardTitle className="font-display">Upload Image</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Drop zone */}
                <div className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-primary/50 transition-colors cursor-pointer group">
                  <div className="space-y-4">
                    <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <svg 
                        className="w-8 h-8 text-primary" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-base font-medium text-foreground">
                        Drop image here or click to browse
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Supports JPG, PNG up to 10MB
                      </p>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={handleUpload}
                  disabled={analyzing}
                  className="w-full bg-primary hover:bg-primary/90"
                  size="lg"
                >
                  {analyzing ? 'Analyzing...' : 'Start Analysis'}
                </Button>

                {/* Progress */}
                {analyzing && (
                  <div className="space-y-2 animate-fade-in">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Processing...</span>
                      <span className="text-primary font-medium">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                    <p className="text-xs text-muted-foreground">
                      Running: Adaptive Face Encoding → Identity Conflict Detection
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Results Section */}
            <Card className="bg-card/50 backdrop-blur-sm border-border">
              <CardHeader>
                <CardTitle className="font-display">Analysis Results</CardTitle>
              </CardHeader>
              <CardContent>
                {!results && !analyzing && (
                  <div className="py-12 text-center">
                    <div className="w-16 h-16 mx-auto bg-muted/50 rounded-full flex items-center justify-center mb-4">
                      <svg 
                        className="w-8 h-8 text-muted-foreground" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Upload an image to see analysis results
                    </p>
                  </div>
                )}

                {results && (
                  <div className="space-y-6 animate-fade-in">
                    {/* Detection Result */}
                    <div className="flex items-center justify-between p-4 rounded-lg bg-destructive/10 border border-destructive/30">
                      <div>
                        <p className="text-sm text-muted-foreground">Detection Status</p>
                        <p className="text-lg font-display font-bold text-destructive">
                          Morphed Image Detected
                        </p>
                      </div>
                      <Badge className="bg-destructive text-destructive-foreground">
                        {results.confidence}% Confidence
                      </Badge>
                    </div>

                    {/* Identity Breakdown */}
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-3">
                        Identity Contributors ({results.identityCount})
                      </h4>
                      <div className="space-y-3">
                        {results.identityRatios.map((identity, idx) => (
                          <div key={idx}>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="font-medium">{identity.id}</span>
                              <span className="text-muted-foreground">{identity.ratio}%</span>
                            </div>
                            <Progress value={identity.ratio} className="h-2" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 rounded-lg bg-muted/30">
                        <div className="text-2xl font-display font-bold text-primary">
                          {results.metrics.conflictScore}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Conflict Score
                        </div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-muted/30">
                        <div className="text-2xl font-display font-bold text-accent">
                          {results.metrics.reconstructionQuality}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Recon Quality
                        </div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-muted/30">
                        <div className="text-2xl font-display font-bold text-secondary">
                          {results.metrics.explainabilityIndex}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Explainability
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4">
                      <Button variant="outline" className="flex-1">
                        View Heatmap
                      </Button>
                      <Button variant="outline" className="flex-1">
                        Download Report
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnalysisDemo;

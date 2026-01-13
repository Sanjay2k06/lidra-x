import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { toast } from 'sonner';

export const VoiceChatInterface = ({ onClose }) => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! I\'m your LIDRA-X AI assistant. Ask me about morphed image detection, system algorithms, or analysis results.',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const mockResponses = {
    morph: "LIDRA-X uses advanced Latent Identity Decomposition to detect morphed images. The system analyzes facial embeddings across multiple regions to identify conflicting identity signals. Our Identity Conflict Estimator produces a confidence score, typically achieving 99.8% accuracy.",
    algorithm: "The core algorithms include: 1) Adaptive Face Encoding (AFE) for deep embedding extraction, 2) Identity Conflict Estimator (ICE) for signal detection, 3) Latent Identity Decomposition (LID) for identity separation, 4) Probable Face Reconstruction (PFR) using GAN-based latent inversion, and 5) Explainable Morph Attribution (EMA) for transparent forensics.",
    confidence: "Confidence scores represent the system's certainty in detecting morphed images. Scores above 90% indicate high confidence with strong identity conflict signals. The score combines multiple factors: embedding consistency, regional analysis, and cross-validation metrics.",
    identity: "Identity contributors are detected through latent space decomposition. Each face embedding is analyzed to identify multiple identity vectors. The system estimates contribution ratios (e.g., 65% Identity A, 35% Identity B) based on feature distribution across facial regions.",
    default: "I can help explain system functionality, algorithm details, analysis results, and security features. Try asking about 'morphed detection', 'algorithms', 'confidence scores', or 'identity decomposition'."
  };

  const getResponse = (query) => {
    const lowerQuery = query.toLowerCase();
    if (lowerQuery.includes('morph') || lowerQuery.includes('detect')) {
      return mockResponses.morph;
    } else if (lowerQuery.includes('algorithm') || lowerQuery.includes('how') || lowerQuery.includes('work')) {
      return mockResponses.algorithm;
    } else if (lowerQuery.includes('confidence') || lowerQuery.includes('score')) {
      return mockResponses.confidence;
    } else if (lowerQuery.includes('identity') || lowerQuery.includes('contributor')) {
      return mockResponses.identity;
    }
    return mockResponses.default;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = {
      role: 'user',
      content: input,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    
    const currentInput = input;
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        role: 'assistant',
        content: getResponse(currentInput),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const handleVoiceToggle = () => {
    if (isListening) {
      setIsListening(false);
      toast.info('Voice input stopped');
    } else {
      setIsListening(true);
      toast.info('Voice input active', {
        description: 'Mock: In production, this would use Speech-to-Text API'
      });
      
      // Mock voice input
      setTimeout(() => {
        setIsListening(false);
        setInput('Why is this image flagged as morphed?');
        toast.success('Voice captured');
      }, 2000);
    }
  };

  const handleSpeak = (text) => {
    setIsSpeaking(true);
    toast.info('Speaking...', {
      description: 'Mock: In production, this would use Text-to-Speech API'
    });
    
    setTimeout(() => {
      setIsSpeaking(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <Card className="w-full max-w-3xl h-[600px] flex flex-col bg-card/95 backdrop-blur-md border-border shadow-elegant">
        <CardHeader className="border-b border-border flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <svg 
                  className="w-6 h-6 text-primary-foreground" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div>
                <CardTitle className="font-display">AI Assistant</CardTitle>
                <p className="text-xs text-muted-foreground">Trained on LIDRA-X systems</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-primary/10 text-primary border-primary/20">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse mr-2"></span>
                Online
              </Badge>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={onClose}
              >
                <svg 
                  className="w-5 h-5" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message, index) => (
            <div 
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
            >
              <div className={`max-w-[80%] ${message.role === 'user' ? 'order-2' : 'order-1'}`}>
                <div className={`rounded-2xl px-4 py-3 ${
                  message.role === 'user' 
                    ? 'bg-primary text-primary-foreground ml-2' 
                    : 'bg-muted/50 text-foreground mr-2'
                }`}>
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
                {message.role === 'assistant' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="mt-1 h-7 text-xs"
                    onClick={() => handleSpeak(message.content)}
                    disabled={isSpeaking}
                  >
                    <svg 
                      className="w-3 h-3 mr-1" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    </svg>
                    Speak
                  </Button>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </CardContent>

        <div className="border-t border-border p-4 flex-shrink-0">
          <div className="flex items-center space-x-2">
            <Button
              variant={isListening ? "default" : "outline"}
              size="sm"
              onClick={handleVoiceToggle}
              className={isListening ? 'animate-pulse-glow' : ''}
            >
              <svg 
                className="w-5 h-5" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </Button>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about algorithms, detection, or analysis..."
              className="flex-1"
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim()}
              className="bg-primary hover:bg-primary/90"
            >
              <svg 
                className="w-5 h-5" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Voice & chat powered by multilingual AI • Mock implementation
          </p>
        </div>
      </Card>
    </div>
  );
};

export default VoiceChatInterface;

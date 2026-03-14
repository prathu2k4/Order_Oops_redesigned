import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { CheckCircle2, Clock, Package, Truck, Home } from 'lucide-react';
import { TopNavbar } from '../components/TopNavbar';
import { Footer } from '../components/Footer';

export function OrderTracking() {
  const location = useLocation();
  const navigate = useNavigate();
  const orderId = location.state?.orderId || 'ORD12345678';
  const [currentStatus, setCurrentStatus] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  // Realistic order statuses
  const statuses = [
    { 
      label: 'Order Received', 
      description: 'Your order has been confirmed',
      icon: CheckCircle2,
      time: '0 min'
    },
    { 
      label: 'Preparing Food', 
      description: 'Our chef is preparing your meal',
      icon: Package,
      time: '5-10 min'
    },
    { 
      label: 'Out for Delivery', 
      description: 'Your order is on the way',
      icon: Truck,
      time: '15-20 min'
    },
    { 
      label: 'Delivered', 
      description: 'Enjoy your meal!',
      icon: Home,
      time: '25-30 min'
    },
  ];

  // Progress through statuses realistically
  useEffect(() => {
    const intervals = [5000, 8000, 10000]; // 5s, 8s, 10s delays between stages
    
    if (currentStatus < statuses.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStatus(prev => prev + 1);
      }, intervals[currentStatus] || 5000);
      
      return () => clearTimeout(timer);
    }
  }, [currentStatus]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <TopNavbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Order Info Card */}
        <Card className="mb-8 border-2 border-primary">
          <CardContent className="p-6">
            <div className="text-center">
              <h2 className="text-xl font-semibold mb-2">Order ID: {orderId}</h2>
              <p className="text-muted-foreground">
                {currentStatus === statuses.length - 1 
                  ? 'Your order has been delivered!' 
                  : 'Your order is being processed'}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Progress Tracker */}
        <Card>
          <CardHeader>
            <CardTitle>Order Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {statuses.map((status, index) => {
                const Icon = status.icon;
                const isCompleted = index <= currentStatus;
                const isCurrent = index === currentStatus;
                
                return (
                  <div key={index} className="relative">
                    {index !== statuses.length - 1 && (
                      <div 
                        className={`absolute left-6 top-12 w-0.5 h-16 transition-colors ${
                          isCompleted ? 'bg-primary' : 'bg-border'
                        }`}
                      />
                    )}
                    
                    <div className="flex gap-4 items-start">
                      <div className={`
                        w-12 h-12 rounded-full flex items-center justify-center transition-all
                        ${isCompleted 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted text-muted-foreground'
                        }
                        ${isCurrent ? 'ring-4 ring-primary/20 scale-110' : ''}
                      `}>
                        <Icon className="w-6 h-6" />
                      </div>
                      
                      <div className="flex-1 pt-2">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className={`font-semibold ${
                            isCompleted ? 'text-foreground' : 'text-muted-foreground'
                          }`}>
                            {status.label}
                          </h3>
                          {isCurrent && (
                            <div className="flex items-center gap-2 text-primary">
                              <Clock className="w-4 h-4 animate-pulse" />
                              <span className="text-sm font-medium">{status.time}</span>
                            </div>
                          )}
                        </div>
                        <p className={`text-sm ${
                          isCompleted ? 'text-muted-foreground' : 'text-muted-foreground/60'
                        }`}>
                          {status.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {currentStatus === statuses.length - 1 && (
              <div className="mt-8 text-center space-y-4">
                <div className="text-6xl">🎉</div>
                <p className="text-lg font-semibold">Thank you for your order!</p>
                <p className="text-muted-foreground">We hope you enjoy your meal</p>
                <Button 
                  className="mt-4 bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={() => navigate('/')}
                >
                  Order Again
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Support Info */}
        <Card className="mt-6">
          <CardContent className="p-6">
            <div className="text-center text-sm text-muted-foreground">
              <p>Need help with your order?</p>
              <p className="font-semibold text-foreground mt-1">Call us: 1800-123-4567</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
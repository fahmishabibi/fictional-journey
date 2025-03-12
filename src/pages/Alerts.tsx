
import React from 'react';
import Header from '@/components/layout/Header';
import { MealProvider } from '@/contexts/MealContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, Droplet, HeartPulse, Info } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';

const AlertsPage = () => {
  return (
    <MealProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 container py-6 space-y-6 max-w-6xl pb-20 md:pb-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight">Health Alerts & Reminders</h1>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Bell className="h-5 w-5 text-health-green" />
                  Active Reminders
                </CardTitle>
                <CardDescription>
                  Stay on track with your health goals
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Water reminder */}
                <div className="flex items-start gap-4 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                  <div className="bg-health-blue/20 p-2 rounded-full">
                    <Droplet className="h-6 w-6 text-health-blue" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-medium">Hydration Reminder</h3>
                    <p className="text-sm text-muted-foreground">
                      Remember to drink water regularly throughout the day. Staying hydrated helps maintain energy levels and supports overall health.
                    </p>
                    <Button variant="link" size="sm" className="px-0">
                      Mark as done
                    </Button>
                  </div>
                </div>
                
                {/* Protein reminder */}
                <div className="flex items-start gap-4 p-4 bg-orange-50 dark:bg-orange-950/30 rounded-lg">
                  <div className="bg-health-orange/20 p-2 rounded-full">
                    <Info className="h-6 w-6 text-health-orange" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-medium">Nutrition Alert</h3>
                    <p className="text-sm text-muted-foreground">
                      Your protein intake has been below the recommended level for the past three days. Consider adding more protein-rich foods to your meals.
                    </p>
                    <Button variant="link" size="sm" className="px-0">
                      Get recommendations
                    </Button>
                  </div>
                </div>
                
                {/* Health reminder */}
                <div className="flex items-start gap-4 p-4 bg-green-50 dark:bg-green-950/30 rounded-lg">
                  <div className="bg-health-green/20 p-2 rounded-full">
                    <HeartPulse className="h-6 w-6 text-health-green" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-medium">Weekly Health Report</h3>
                    <p className="text-sm text-muted-foreground">
                      Your weekly health report is ready. Review your nutrition trends and get personalized recommendations for improving your diet.
                    </p>
                    <Button variant="link" size="sm" className="px-0">
                      View report
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Bell className="h-5 w-5 text-muted-foreground" />
                  Notification Settings
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h3 className="font-medium text-sm">Reminder Frequency</h3>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="rounded-full">Every 2 hours</Button>
                    <Button variant="outline" size="sm" className="rounded-full bg-primary text-primary-foreground">Every 3 hours</Button>
                    <Button variant="outline" size="sm" className="rounded-full">Every 4 hours</Button>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-4">
                  <h3 className="font-medium text-sm">Notification Types</h3>
                  <div className="space-y-2">
                    <NotificationSetting
                      title="Water reminders"
                      description="Reminders to drink water throughout the day"
                      enabled={true}
                    />
                    <NotificationSetting
                      title="Meal reminders"
                      description="Reminders for regular meal times"
                      enabled={true}
                    />
                    <NotificationSetting
                      title="Nutrition alerts"
                      description="Alerts when nutrient intake is too high or low"
                      enabled={true}
                    />
                    <NotificationSetting
                      title="Weekly reports"
                      description="Notifications when weekly health reports are ready"
                      enabled={false}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </MealProvider>
  );
};

interface NotificationSettingProps {
  title: string;
  description: string;
  enabled: boolean;
}

const NotificationSetting: React.FC<NotificationSettingProps> = ({ 
  title, 
  description, 
  enabled 
}) => {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h4 className="font-medium">{title}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className={`w-12 h-6 rounded-full transition-colors ${enabled ? 'bg-health-green' : 'bg-muted'} relative`}>
        <div 
          className={`absolute w-5 h-5 rounded-full bg-white top-0.5 transition-transform ${enabled ? 'translate-x-6' : 'translate-x-0.5'}`}
        />
      </div>
    </div>
  );
};

export default AlertsPage;


import React from 'react';
import Header from '@/components/layout/Header';
import { MealProvider } from '@/contexts/MealContext';
import HealthInsights from '@/components/health/HealthInsights';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { FileText, Heart, Leaf, AlertTriangle } from 'lucide-react';

const ReportsPage = () => {
  return (
    <MealProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 container py-6 space-y-6 max-w-6xl pb-20 md:pb-6">
          <div className="space-y-6">
            <h1 className="text-2xl font-bold tracking-tight">Health Reports</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="glassmorphism">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-health-orange icon-bounce" />
                    Daily Health Report
                  </h2>
                  <Separator className="my-3" />
                  <div className="space-y-4">
                    <p>Your daily nutrition is on track. You've consumed 1,600 calories today, which is within your target range.</p>
                    <p>Protein intake: 65g (86% of daily goal)</p>
                    <p>Carbohydrates: 180g (72% of daily goal)</p>
                    <p>Fats: 58g (90% of daily goal)</p>
                    <p className="font-medium mt-4">Recommendations from Medical Professionals:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Consider increasing your water intake by 500ml</li>
                      <li>Add one more serving of vegetables to your dinner</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="glassmorphism">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Heart className="h-5 w-5 text-health-red icon-bounce" />
                    Weekly Health Analysis
                  </h2>
                  <Separator className="my-3" />
                  <div className="space-y-4">
                    <p>Your weekly nutrition trends show improvement in protein consumption and hydration levels.</p>
                    <p>Average daily calories: 1,750 (consistent with goals)</p>
                    <p className="font-medium mt-4">Hospital Nutrition Team Insights:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Your meal logging consistency has improved by 20%</li>
                      <li>Recommended to add more leafy greens to your diet</li>
                      <li>Consider reducing processed food intake by another 10%</li>
                    </ul>
                    <p className="font-medium mt-4">Upcoming Health Checkpoints:</p>
                    <p>Monthly nutrition review: 12 days remaining</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="glassmorphism">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Leaf className="h-5 w-5 text-health-green icon-bounce" />
                    Healthy Insights
                  </h2>
                  <Separator className="my-3" />
                  <HealthInsights />
                </CardContent>
              </Card>
              
              <Card className="glassmorphism">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-400 icon-bounce" />
                    Health Alerts & Reminders
                  </h2>
                  <Separator className="my-3" />
                  <div className="space-y-4">
                    <p className="font-medium">Active Reminders:</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Track your water consumption daily</li>
                      <li>Log all meals consistently for better insights</li>
                      <li>Increase vegetable intake this week</li>
                    </ul>
                    
                    <p className="font-medium mt-4">Upcoming Meal Schedule:</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Breakfast: 7:30 AM - 8:30 AM</li>
                      <li>Lunch: 12:00 PM - 1:00 PM</li>
                      <li>Dinner: 6:30 PM - 7:30 PM</li>
                    </ul>
                    
                    <p className="mt-4 text-sm italic">
                      Stay on track with your health goals by following these reminders
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </MealProvider>
  );
};

export default ReportsPage;

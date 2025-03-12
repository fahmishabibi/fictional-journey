
import React from 'react';
import Header from '@/components/layout/Header';
import { MealProvider } from '@/contexts/MealContext';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from '@/components/ui/separator';
import { FileText, BarChart, Settings, User } from 'lucide-react';

const ProfilePage = () => {
  return (
    <MealProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 container py-6 space-y-6 max-w-6xl pb-20 md:pb-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight">Your Profile</h1>
            <Button variant="outline" className="flex items-center gap-1">
              <Settings className="h-4 w-4" />
              Edit Profile
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <User className="h-5 w-5 text-health-green" />
                    Profile Information
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="flex flex-col items-center space-y-3">
                    <Avatar className="h-24 w-24">
                      <AvatarImage src="" />
                      <AvatarFallback className="bg-health-green text-white text-2xl">JD</AvatarFallback>
                    </Avatar>
                    <h2 className="text-xl font-bold">John Doe</h2>
                    <p className="text-sm text-muted-foreground">Member since January 2023</p>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-sm text-muted-foreground">Email</h3>
                      <p className="font-medium">john.doe@example.com</p>
                    </div>
                    
                    <div>
                      <h3 className="text-sm text-muted-foreground">Age</h3>
                      <p className="font-medium">35 years</p>
                    </div>
                    
                    <div>
                      <h3 className="text-sm text-muted-foreground">Height</h3>
                      <p className="font-medium">5'10" (178 cm)</p>
                    </div>
                    
                    <div>
                      <h3 className="text-sm text-muted-foreground">Weight</h3>
                      <p className="font-medium">165 lbs (75 kg)</p>
                    </div>
                    
                    <div>
                      <h3 className="text-sm text-muted-foreground">Health Goal</h3>
                      <p className="font-medium">Maintain a balanced diet</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="md:col-span-2 space-y-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BarChart className="h-5 w-5 text-health-green" />
                    Nutrition Goals
                  </CardTitle>
                  <CardDescription>
                    Your personalized nutrition targets
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="flex flex-col items-center p-3 bg-muted/50 rounded-lg">
                      <span className="text-sm text-muted-foreground">Daily Calories</span>
                      <span className="text-xl font-bold">2,000</span>
                      <span className="text-xs text-muted-foreground">kcal</span>
                    </div>
                    
                    <div className="flex flex-col items-center p-3 bg-muted/50 rounded-lg">
                      <span className="text-sm text-muted-foreground">Protein</span>
                      <span className="text-xl font-bold">75</span>
                      <span className="text-xs text-muted-foreground">grams</span>
                    </div>
                    
                    <div className="flex flex-col items-center p-3 bg-muted/50 rounded-lg">
                      <span className="text-sm text-muted-foreground">Carbs</span>
                      <span className="text-xl font-bold">275</span>
                      <span className="text-xs text-muted-foreground">grams</span>
                    </div>
                    
                    <div className="flex flex-col items-center p-3 bg-muted/50 rounded-lg">
                      <span className="text-sm text-muted-foreground">Fat</span>
                      <span className="text-xl font-bold">55</span>
                      <span className="text-xs text-muted-foreground">grams</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t">
                    <Button variant="outline" className="w-full">
                      Customize Nutrition Goals
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileText className="h-5 w-5 text-health-green" />
                    Health Reports
                  </CardTitle>
                  <CardDescription>
                    Your weekly nutrition and health reports
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between p-3 border rounded-lg hover:bg-muted/20 transition-colors cursor-pointer">
                      <div>
                        <h3 className="font-medium">Weekly Health Report</h3>
                        <p className="text-sm text-muted-foreground">June 12 - June 18, 2023</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </div>
                    
                    <div className="flex justify-between p-3 border rounded-lg hover:bg-muted/20 transition-colors cursor-pointer">
                      <div>
                        <h3 className="font-medium">Weekly Health Report</h3>
                        <p className="text-sm text-muted-foreground">June 5 - June 11, 2023</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </div>
                    
                    <div className="flex justify-between p-3 border rounded-lg hover:bg-muted/20 transition-colors cursor-pointer">
                      <div>
                        <h3 className="font-medium">Weekly Health Report</h3>
                        <p className="text-sm text-muted-foreground">May 29 - June 4, 2023</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </div>
                    
                    <div className="mt-2 text-center">
                      <Button variant="link">View all reports</Button>
                    </div>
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

export default ProfilePage;

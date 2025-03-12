
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.7d68018aacb34ae4aae9cd688c994c75',
  appName: 'mealwellness-hub',
  webDir: 'dist',
  server: {
    url: 'https://7d68018a-acb3-4ae4-aae9-cd688c994c75.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#FFFFFF"
    }
  }
};

export default config;

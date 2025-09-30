import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.af650eaa307c4516bb8023dbf56f3c27',
  appName: 'Carbon Copy',
  webDir: 'dist',
  server: {
    url: 'https://af650eaa-307c-4516-bb80-23dbf56f3c27.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#10b981",
      showSpinner: false
    }
  }
};

export default config;

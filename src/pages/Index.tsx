import { AuthTabs } from "@/components/AuthTabs";
import heroPets from "../assets/hero-pets.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-soft flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{ backgroundImage: `url(${heroPets})` }}
      />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-nature/20 rounded-full blur-xl" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-ocean/20 rounded-full blur-xl" />
      <div className="absolute top-1/2 left-1/4 w-20 h-20 bg-primary/10 rounded-full blur-lg" />
      
      {/* Main Content */}
      <div className="relative z-10 w-full max-w-lg">
        <AuthTabs />
      </div>
      
      {/* Footer */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
        <p className="text-xs text-muted-foreground/70">
          © 2024 Somar - Conectando corações que cuidam
        </p>
      </div>
    </div>
  );
};

export default Index;
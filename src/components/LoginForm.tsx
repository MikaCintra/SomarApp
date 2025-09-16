import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link, useNavigate } from "react-router-dom";

export const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simular autenticação
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Login realizado!",
        description: "Bem-vindo de volta à plataforma Somar.",
      });
    }, 1500);
  };




  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-medium">
          E-mail da organização
        </Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="email"
            type="email"
            placeholder="contato@suaong.org.br"
            className="pl-10 h-12 border-border/50 focus:ring-2 focus:ring-primary/20 transition-smooth"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password" className="text-sm font-medium">
          Senha
        </Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Digite sua senha"
            className="pl-10 pr-10 h-12 border-border/50 focus:ring-2 focus:ring-primary/20 transition-smooth"
            required
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 hover:bg-transparent"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4 text-muted-foreground" />
            ) : (
              <Eye className="h-4 w-4 text-muted-foreground" />
            )}
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <button
          type="button"
          className="text-primary hover:text-primary/80 transition-smooth"
        >
          Esqueceu a senha?
        </button>
      </div>

      <Button 
        type="submit" 
        className="w-full h-12 bg-gradient-primary hover:shadow-medium transition-all duration-300 hover:scale-[1.02]"
        disabled={isLoading}
        // onClick={() => navigator('/InstituicoesPage.tsx')}
      >
        {isLoading ? "Entrando..." : "Entrar na plataforma"}
      </Button>

      <Link to="/InstituicoesPage"><button>Teste</button></Link>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-border/50" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-card px-2 text-muted-foreground">Ou continue com</span>
        </div>
      </div>

      <Button 
        type="button" 
        variant="outline" 
        className="w-full h-12 border-border/50 hover:bg-accent/50 transition-smooth"
      >
        <Mail className="mr-2 h-4 w-4" />
        Google
      </Button>

      

    </form>
  );
};
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Building2, Mail, Lock, Eye, EyeOff, User, FileText, Heart, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type UserType = "volunteer" | "ong" | null;

export const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userType, setUserType] = useState<UserType>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simular cadastro
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Cadastro realizado!",
        description: userType === "volunteer" 
          ? "Cadastro de voluntário realizado! Bem-vindo à Somar!" 
          : "Sua ONG foi registrada com sucesso. Bem-vindo à Somar!",
      });
    }, 2000);
  };

  const resetUserType = () => {
    setUserType(null);
  };

  // Tela de seleção do tipo de usuário
  if (!userType) {
    return (
      
      <div className="space-y-6">
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold mb-2">Como você quer participar?</h3>
          <p className="text-sm text-muted-foreground">
            Escolha a opção que melhor descreve seu perfil
          </p>
        </div>

        <div className="grid gap-4">
          <Button
            type="button"
            variant="outline"
            className="h-20 p-4 border-2 hover:border-primary hover:bg-accent/50 transition-all duration-300 group"
            onClick={() => setUserType("volunteer")}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-nature/20 to-ocean/20 rounded-full flex items-center justify-center group-hover:from-nature/30 group-hover:to-ocean/30 transition-all">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <div className="text-left">
                <div className="font-semibold">Ser um voluntário</div>
                <div className="text-sm text-muted-foreground">
                  Quero ajudar ONGs e pets como voluntário
                </div>
              </div>
            </div>
          </Button>

          <Button
            type="button"
            variant="outline"
            className="h-20 p-4 border-2 hover:border-primary hover:bg-accent/50 transition-all duration-300 group"
            onClick={() => setUserType("ong")}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-ocean/20 to-nature/20 rounded-full flex items-center justify-center group-hover:from-ocean/30 group-hover:to-nature/30 transition-all">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
              <div className="text-left">
                <div className="font-semibold">Cadastrar minha ONG</div>
                <div className="text-sm text-muted-foreground">
                  Represento uma organização de proteção animal
                </div>
              </div>
            </div>
          </Button>
        </div>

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
      </div>
    );
  }

  // Formulário de Voluntário
  if (userType === "volunteer") {
    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={resetUserType}
            className="p-1 h-auto hover:bg-transparent"
          >
            ←
          </Button>
          <span className="text-sm text-muted-foreground">Cadastro de Voluntário</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="first-name" className="text-sm font-medium">
              Nome
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="first-name"
                placeholder="Seu nome"
                className="pl-10 h-12 border-border/50 focus:ring-2 focus:ring-primary/20 transition-smooth"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="last-name" className="text-sm font-medium">
              Sobrenome
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="last-name"
                placeholder="Seu sobrenome"
                className="pl-10 h-12 border-border/50 focus:ring-2 focus:ring-primary/20 transition-smooth"
                required
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="volunteer-email" className="text-sm font-medium">
            E-mail pessoal
          </Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="volunteer-email"
              type="email"
              placeholder="seuemail@exemplo.com"
              className="pl-10 h-12 border-border/50 focus:ring-2 focus:ring-primary/20 transition-smooth"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="volunteer-bio" className="text-sm font-medium">
            Conte um pouco sobre você
          </Label>
          <div className="relative">
            <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Textarea
              id="volunteer-bio"
              placeholder="Sua experiência com animais, motivação para ajudar..."
              className="pl-10 min-h-20 border-border/50 focus:ring-2 focus:ring-primary/20 transition-smooth resize-none"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="volunteer-password" className="text-sm font-medium">
            Senha
          </Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="volunteer-password"
              type={showPassword ? "text" : "password"}
              placeholder="Crie uma senha segura"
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

        <div className="flex items-start space-x-2 text-sm">
          <input 
            type="checkbox" 
            id="volunteer-terms" 
            className="mt-1" 
            required 
          />
          <Label htmlFor="volunteer-terms" className="text-muted-foreground leading-5">
            Concordo com os{" "}
            <button type="button" className="text-primary hover:text-primary/80 transition-smooth">
              termos de uso
            </button>
            {" "}e{" "}
            <button type="button" className="text-primary hover:text-primary/80 transition-smooth">
              política de privacidade
            </button>
          </Label>
        </div>

        <Button 
          type="submit" 
          className="w-full h-12 bg-gradient-primary hover:shadow-medium transition-all duration-300 hover:scale-[1.02]"
          disabled={isLoading}
        >
          {isLoading ? "Cadastrando..." : "Cadastrar como Voluntário"}
        </Button>
      </form>
    );
  }

  // Formulário de ONG
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={resetUserType}
          className="p-1 h-auto hover:bg-transparent"
        >
          ←
        </Button>
        <span className="text-sm text-muted-foreground">Cadastro de ONG</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor="org-name" className="text-sm font-medium">
            Nome da ONG
          </Label>
          <div className="relative">
            <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="org-name"
              placeholder="ONG Patinhas"
              className="pl-10 h-12 border-border/50 focus:ring-2 focus:ring-primary/20 transition-smooth"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="responsible" className="text-sm font-medium">
            Responsável
          </Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="responsible"
              placeholder="Seu nome"
              className="pl-10 h-12 border-border/50 focus:ring-2 focus:ring-primary/20 transition-smooth"
              required
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="register-email" className="text-sm font-medium">
          E-mail da organização
        </Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="register-email"
            type="email"
            placeholder="contato@suaong.org.br"
            className="pl-10 h-12 border-border/50 focus:ring-2 focus:ring-primary/20 transition-smooth"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className="text-sm font-medium">
          Descrição da ONG
        </Label>
        <div className="relative">
          <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Textarea
            id="description"
            placeholder="Conte um pouco sobre o trabalho da sua ONG com animais..."
            className="pl-10 min-h-20 border-border/50 focus:ring-2 focus:ring-primary/20 transition-smooth resize-none"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="register-password" className="text-sm font-medium">
          Senha
        </Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="register-password"
            type={showPassword ? "text" : "password"}
            placeholder="Crie uma senha segura"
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

      <div className="flex items-start space-x-2 text-sm">
        <input 
          type="checkbox" 
          id="terms" 
          className="mt-1" 
          required 
        />
        <Label htmlFor="terms" className="text-muted-foreground leading-5">
          Concordo com os{" "}
          <button type="button" className="text-primary hover:text-primary/80 transition-smooth">
            termos de uso
          </button>
          {" "}e{" "}
          <button type="button" className="text-primary hover:text-primary/80 transition-smooth">
            política de privacidade
          </button>
        </Label>
      </div>

      <Button 
        type="submit" 
        className="w-full h-12 bg-gradient-primary hover:shadow-medium transition-all duration-300 hover:scale-[1.02]"
        disabled={isLoading}
      >
        {isLoading ? "Cadastrando..." : "Cadastrar ONG"}
      </Button>
    </form>
  );
};
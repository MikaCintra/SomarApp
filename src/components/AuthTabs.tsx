import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";
import { Heart } from "lucide-react";

export const AuthTabs = () => {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center shadow-medium">
            <Heart className="w-6 h-6 text-white" fill="currentColor" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Somar
          </h1>
        </div>
        <p className="text-muted-foreground text-lg">
          Conectando ONGs que cuidam com amor
        </p>
      </div>

      <Card className="shadow-medium border-0 bg-gradient-card backdrop-blur-sm">
        <CardHeader className="space-y-1 pb-4">
          <CardTitle className="text-2xl font-semibold text-center">
            {activeTab === "login" ? "Entrar na plataforma" : "Cadastrar sua ONG"}
          </CardTitle>
          <CardDescription className="text-center">
            {activeTab === "login" 
              ? "Acesse sua conta para continuar ajudando pets" 
              : "Junte-se à nossa rede de cuidado animal"
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6 bg-muted/50">
              <TabsTrigger 
                value="login" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-smooth"
              >
                Entrar
              </TabsTrigger>
              <TabsTrigger 
                value="register"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-smooth"
              >
                Cadastrar
              </TabsTrigger>
            </TabsList>
            <TabsContent value="login" className="space-y-4 mt-0">
              <LoginForm />
            </TabsContent>
            <TabsContent value="register" className="space-y-4 mt-0">
              <RegisterForm />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

    </div>
  );
};
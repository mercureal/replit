import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useLocation } from "wouter";
import { Github, Gamepad2 } from "lucide-react";

export function AuthPage() {
  const [location] = useLocation();
  const defaultTab = location === "/register" ? "register" : "login";

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex flex-col justify-between bg-black relative overflow-hidden p-12 text-white">
        <div className="absolute inset-0">
          <img 
            src="/images/hero-abstract.png" 
            alt="Background" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent" />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-8">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-background font-bold font-display text-xl">
              N
            </div>
            <span className="font-display font-bold text-xl tracking-tight">
              NEXUS <span className="text-primary">MARKET</span>
            </span>
          </div>
        </div>

        <div className="relative z-10 space-y-6">
          <h1 className="text-5xl font-bold font-display leading-tight">
            The Safest Marketplace for <br />
            <span className="text-primary">Digital Assets</span>
          </h1>
          <p className="text-lg text-white/70 max-w-md">
            Join 100,000+ gamers, creators, and traders buying and selling accounts securely with our escrow protection.
          </p>
          
          <div className="flex gap-4 pt-4">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/10 w-40">
              <div className="text-3xl font-bold font-mono">$2.5M+</div>
              <div className="text-xs text-white/60 uppercase tracking-wider">Volume Traded</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/10 w-40">
              <div className="text-3xl font-bold font-mono">0%</div>
              <div className="text-xs text-white/60 uppercase tracking-wider">Fraud Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          <Tabs defaultValue={defaultTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="login" onClick={() => window.history.pushState(null, "", "/login")}>Login</TabsTrigger>
              <TabsTrigger value="register" onClick={() => window.history.pushState(null, "", "/register")}>Register</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login">
              <Card className="border-border/50 bg-card/50">
                <CardHeader>
                  <CardTitle>Welcome back</CardTitle>
                  <CardDescription>Enter your credentials to access your account.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="name@example.com" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">Password</Label>
                      <Link href="/forgot-password">
                        <a className="text-xs text-primary hover:underline">Forgot password?</a>
                      </Link>
                    </div>
                    <Input id="password" type="password" />
                  </div>
                  <Button className="w-full bg-primary text-background font-bold hover:bg-primary/90">
                    Sign In
                  </Button>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                  <div className="relative w-full text-center text-xs text-muted-foreground">
                    <span className="bg-card px-2 relative z-10">Or continue with</span>
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-border"></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 w-full">
                    <Button variant="outline" className="w-full">
                      <Github className="mr-2 h-4 w-4" /> Google
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Gamepad2 className="mr-2 h-4 w-4" /> Discord
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </TabsContent>
            
            <TabsContent value="register">
              <Card className="border-border/50 bg-card/50">
                <CardHeader>
                  <CardTitle>Create an account</CardTitle>
                  <CardDescription>Enter your email below to create your account.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="reg-email">Email</Label>
                    <Input id="reg-email" type="email" placeholder="name@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-password">Password</Label>
                    <Input id="reg-password" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-confirm">Confirm Password</Label>
                    <Input id="reg-confirm" type="password" />
                  </div>
                  <Button className="w-full bg-primary text-background font-bold hover:bg-primary/90">
                    Create Account
                  </Button>
                </CardContent>
                <CardFooter>
                   <p className="text-xs text-center text-muted-foreground w-full">
                     By clicking create account, you agree to our <a href="#" className="underline hover:text-primary">Terms of Service</a> and <a href="#" className="underline hover:text-primary">Privacy Policy</a>.
                   </p>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

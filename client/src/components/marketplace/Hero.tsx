import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Lock, Zap } from "lucide-react";
import { Link } from "wouter";

export function Hero() {
  return (
    <div className="relative overflow-hidden border-b border-white/5">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero-abstract.png" 
          alt="Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider animate-in fade-in slide-in-from-left-4 duration-700">
            <ShieldCheck className="h-3 w-3" /> Secure Escrow Included
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            Buy & Sell <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary animate-gradient-x">Digital Assets</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-lg animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            The most secure marketplace for gaming accounts, social media handles, and software licenses. Instant delivery via encrypted channels.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <Link href="/marketplace">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-background font-bold px-8 h-14 text-lg">
                Explore Marketplace
              </Button>
            </Link>
            <Link href="/seller/create">
              <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 h-14 text-lg">
                Start Selling
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-6 pt-8 text-sm text-muted-foreground animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400">
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-primary" />
              <span>Escrow Protection</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-secondary" />
              <span>Instant Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-6 w-6 rounded-full bg-white/10 border border-background"></div>
                ))}
              </div>
              <span>10k+ Users</span>
            </div>
          </div>
        </div>

        <div className="hidden md:block relative animate-in fade-in slide-in-from-right-8 duration-1000 delay-300">
          <div className="relative z-10 glass-card p-6 rounded-2xl max-w-sm mx-auto rotate-3 hover:rotate-0 transition-transform duration-500">
            <div className="absolute -top-10 -right-10 bg-primary/20 w-40 h-40 blur-3xl rounded-full"></div>
            <div className="absolute -bottom-10 -left-10 bg-secondary/20 w-40 h-40 blur-3xl rounded-full"></div>
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500"></div>
                <div>
                  <h4 className="font-bold">Fortnite OG Account</h4>
                  <p className="text-xs text-muted-foreground">Rare Skins + VBucks</p>
                </div>
              </div>
              <span className="font-mono text-primary font-bold">$249.00</span>
            </div>
            <div className="space-y-3">
              <div className="h-32 rounded-lg bg-black/50 overflow-hidden relative">
                <img src="/images/cat-gaming.png" className="w-full h-full object-cover opacity-80" />
                <div className="absolute top-2 right-2 bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">SOLD</div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Seller</span>
                <span className="font-medium">EpicTrader99</span>
              </div>
              <div className="w-full bg-secondary/10 h-1.5 rounded-full overflow-hidden">
                <div className="bg-secondary w-[100%] h-full"></div>
              </div>
              <p className="text-xs text-center text-muted-foreground">Transaction Completed via Escrow</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

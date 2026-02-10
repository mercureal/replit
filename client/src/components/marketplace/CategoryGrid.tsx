import { Card, CardContent } from "@/components/ui/card";
import { Gamepad2, Users, Clapperboard, MonitorPlay, Code2, Bitcoin } from "lucide-react";
import { Link } from "wouter";

const categories = [
  { id: "gaming", name: "Gaming Accounts", icon: Gamepad2, image: "/images/cat-gaming.png", count: "1.2k Listings" },
  { id: "social", name: "Social Media", icon: Users, image: "/images/cat-social.png", count: "850 Listings" },
  { id: "streaming", name: "Streaming", icon: Clapperboard, image: "/images/cat-streaming.png", count: "340 Listings" },
  { id: "software", name: "Software Licenses", icon: Code2, image: null, count: "120 Listings" },
  { id: "crypto", name: "Crypto Wallets", icon: Bitcoin, image: null, count: "50 Listings" },
  { id: "entertainment", name: "Entertainment", icon: MonitorPlay, image: null, count: "200 Listings" },
];

export function CategoryGrid() {
  return (
    <section className="py-16 container mx-auto px-4">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">Browse Categories</h2>
          <p className="text-muted-foreground">Find exactly what you're looking for</p>
        </div>
        <Link href="/marketplace">
          <a className="text-primary hover:text-primary/80 font-medium">View All Categories &rarr;</a>
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((cat) => (
          <Link key={cat.id} href={`/marketplace?category=${cat.id}`}>
            <Card className="group hover:border-primary/50 transition-all cursor-pointer overflow-hidden border-border/50 bg-card/30">
              <CardContent className="p-0">
                <div className="h-32 relative overflow-hidden bg-muted">
                  {cat.image ? (
                    <img 
                      src={cat.image} 
                      alt={cat.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-80" 
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-secondary/5">
                      <cat.icon className="h-10 w-10 text-muted-foreground/50" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <cat.icon className="h-5 w-5 text-primary mb-1" />
                    <h3 className="font-bold text-sm leading-none">{cat.name}</h3>
                    <p className="text-[10px] text-muted-foreground mt-1">{cat.count}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}

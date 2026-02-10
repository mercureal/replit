import { Navbar } from "@/components/marketplace/Navbar";
import { Hero } from "@/components/marketplace/Hero";
import { CategoryGrid } from "@/components/marketplace/CategoryGrid";
import { ListingCard } from "@/components/marketplace/ListingCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

const MOCK_LISTINGS = [
  {
    id: "1",
    title: "Fortnite OG Account | Black Knight | Mako Glider | 200+ Skins",
    price: 450.00,
    image: "/images/cat-gaming.png",
    category: "Gaming",
    seller: { name: "ProGamer123", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pro", rating: 4.9, verified: true },
    tags: ["Fortnite", "Rare", "Full Access"],
    instantDelivery: true,
  },
  {
    id: "2",
    title: "Instagram Page 50k Followers | Fashion Niche | High Engagement",
    price: 320.00,
    image: "/images/cat-social.png",
    category: "Social",
    seller: { name: "SocialBoost", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Social", rating: 4.7, verified: true },
    tags: ["Instagram", "Organic", "Business"],
    instantDelivery: false,
  },
  {
    id: "3",
    title: "Netflix Premium 1 Year Subscription | 4K UHD | Private Profile",
    price: 45.00,
    image: "/images/cat-streaming.png",
    category: "Streaming",
    seller: { name: "StreamKing", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=King", rating: 4.8, verified: false },
    tags: ["Netflix", "4K", "Warranty"],
    instantDelivery: true,
  },
  {
    id: "4",
    title: "Valorant Radiant Account | All Agents | $500 in Skins",
    price: 180.00,
    image: "/images/cat-gaming.png",
    category: "Gaming",
    seller: { name: "ValoTrader", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Valo", rating: 4.5, verified: true },
    tags: ["Valorant", "Ranked", "Skins"],
    instantDelivery: true,
  },
];

export function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      <Navbar />
      <Hero />
      <CategoryGrid />
      
      <section className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Featured Listings</h2>
            <p className="text-muted-foreground">Hand-picked premium accounts with verified sellers</p>
          </div>
          <Link href="/marketplace">
            <Button variant="outline" className="border-primary/20 hover:bg-primary/10">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_LISTINGS.map((listing) => (
            <ListingCard key={listing.id} {...listing} />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 mt-8 border-t border-white/5">
        <div className="bg-gradient-to-r from-secondary/20 to-primary/20 rounded-3xl p-6 md:p-12 text-center relative overflow-hidden border border-white/10">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/hero-abstract.png')] opacity-10 bg-cover bg-center"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold font-display">Ready to Start Selling?</h2>
            <p className="text-base md:text-lg text-muted-foreground">Join thousands of sellers making money from their digital assets. Low fees, secure escrow, and instant payouts.</p>
            <Link href="/seller/create">
              <Button size="lg" className="w-full sm:w-auto bg-foreground text-background hover:bg-foreground/90 font-bold px-8">
                Become a Seller
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

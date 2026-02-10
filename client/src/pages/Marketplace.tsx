import { Navbar } from "@/components/marketplace/Navbar";
import { ListingCard } from "@/components/marketplace/ListingCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter, SlidersHorizontal } from "lucide-react";

// Reuse mock data for now, would be fetched from API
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
  {
    id: "5",
    title: "Steam Account 15 Years | CS2 Prime | 50 Games",
    price: 120.00,
    image: "/images/cat-gaming.png",
    category: "Gaming",
    seller: { name: "SteamVeteren", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Steam", rating: 4.6, verified: true },
    tags: ["Steam", "CS2", "Low Digit"],
    instantDelivery: true,
  },
  {
    id: "6",
    title: "TikTok Account 100k Followers | Verified | US Audience",
    price: 850.00,
    image: "/images/cat-social.png",
    category: "Social",
    seller: { name: "ViralMinds", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Viral", rating: 4.9, verified: true },
    tags: ["TikTok", "Verified", "Monetized"],
    instantDelivery: false,
  },
];

export function Marketplace() {
  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 space-y-6 flex-shrink-0">
            <div className="flex items-center justify-between lg:justify-start gap-2 mb-2">
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-primary" />
                <h2 className="font-bold text-lg">Filters</h2>
              </div>
              <Button variant="ghost" size="sm" className="lg:hidden">Reset</Button>
            </div>
            
            <div className="hidden lg:block space-y-4 glass-card p-4 rounded-lg">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select defaultValue="all">
                  <SelectTrigger>
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="gaming">Gaming</SelectItem>
                    <SelectItem value="social">Social Media</SelectItem>
                    <SelectItem value="streaming">Streaming</SelectItem>
                    <SelectItem value="software">Software</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator className="bg-white/5" />

              <div className="space-y-4">
                <Label>Price Range</Label>
                <Slider defaultValue={[0, 1000]} max={2000} step={10} className="py-4" />
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>$0</span>
                  <span>$2000+</span>
                </div>
              </div>

              <Separator className="bg-white/5" />

              <div className="space-y-3">
                <Label>Listing Type</Label>
                <div className="flex items-center space-x-2">
                  <Checkbox id="instant" />
                  <label htmlFor="instant" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Instant Delivery
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="verified" />
                  <label htmlFor="verified" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Verified Sellers Only
                  </label>
                </div>
              </div>
              
              <Button className="w-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20">
                Apply Filters
              </Button>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative w-full max-w-xl">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search by title, game, or keywords..." 
                  className="pl-9 h-12 bg-card border-border/50"
                />
              </div>
              
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <SlidersHorizontal className="h-4 w-4 md:hidden" />
                <Select defaultValue="featured">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="newest">Newest Arrivals</SelectItem>
                    <SelectItem value="price_low">Price: Low to High</SelectItem>
                    <SelectItem value="price_high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_LISTINGS.map((listing) => (
                <ListingCard key={listing.id} {...listing} />
              ))}
            </div>
            
            <div className="flex justify-center pt-8">
              <Button variant="outline" size="lg" className="min-w-[200px]">
                Load More Listings
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Navbar } from "@/components/marketplace/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ShieldCheck, Star, Zap, Lock, Info, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useRoute } from "wouter";

export function ListingDetails() {
  const [match, params] = useRoute("/listing/:id");
  const id = params?.id;

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      <Navbar />

      {/* Breadcrumb Area - Simplified */}
      <div className="container mx-auto px-4 py-4 text-sm text-muted-foreground">
        Home / Gaming / Fortnite / Rare Accounts / <span className="text-foreground">Fortnite OG Account...</span>
      </div>

      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column - Product Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Gallery */}
          <div className="rounded-xl overflow-hidden border border-border/50 bg-card aspect-video relative group">
            <img 
              src="/images/cat-gaming.png" 
              alt="Listing" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
               <span className="text-white font-bold px-4 py-2 border border-white/20 rounded backdrop-blur-sm bg-black/20">View Gallery (5)</span>
            </div>
          </div>

          {/* Title & Tags */}
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
               <Badge variant="outline" className="border-primary/50 text-primary">Fortnite</Badge>
               <Badge variant="outline">PC</Badge>
               <Badge variant="outline">Xbox</Badge>
               <Badge variant="outline">PS5</Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold font-display mb-4">Fortnite OG Account | Black Knight | Mako Glider | 200+ Skins</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Info className="h-4 w-4" /> Listed 2 days ago</span>
              <span className="flex items-center gap-1"><UsersCount /> 24 people viewing</span>
            </div>
          </div>

          <Separator className="bg-white/5" />

          {/* Description & Tabs */}
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-muted/20">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="specs">Account Specs</TabsTrigger>
              <TabsTrigger value="faq">FAQ</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Selling my personal Fortnite account. I am the original owner. This account has been active since Season 1 Chapter 1. 
              </p>
              <p>
                <strong>Key Features:</strong><br/>
                - Black Knight (Max Season 2 Battle Pass)<br/>
                - Mako Glider (Season 1 Exclusive)<br/>
                - Galaxy Skin (Samsung Exclusive)<br/>
                - 200+ Skins total<br/>
                - 150+ Pickaxes
              </p>
              <p>
                Full email access will be provided. Name change is available. Account is linkable to PSN and Xbox.
                I am selling because I no longer play the game and want to focus on college.
              </p>
              
              <div className="bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-lg flex gap-3 mt-6">
                <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0" />
                <div className="text-sm">
                  <span className="font-bold text-yellow-500 block mb-1">Buyer Protection</span>
                  Never trade outside of Nexus Market. Transactions made outside our escrow system are not protected.
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="specs" className="mt-6">
              <div className="rounded-md border border-border/50">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border/50 hover:bg-transparent">
                      <TableHead>Attribute</TableHead>
                      <TableHead>Value</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow className="border-border/50 hover:bg-muted/10">
                      <TableCell className="font-medium">Account Level</TableCell>
                      <TableCell>2,450</TableCell>
                    </TableRow>
                    <TableRow className="border-border/50 hover:bg-muted/10">
                      <TableCell className="font-medium">V-Bucks</TableCell>
                      <TableCell>1,200</TableCell>
                    </TableRow>
                    <TableRow className="border-border/50 hover:bg-muted/10">
                      <TableCell className="font-medium">Email Access</TableCell>
                      <TableCell className="text-green-500 font-bold">Full Access</TableCell>
                    </TableRow>
                    <TableRow className="border-border/50 hover:bg-muted/10">
                      <TableCell className="font-medium">Can Link To Console?</TableCell>
                      <TableCell>Yes (PSN, Xbox, Switch)</TableCell>
                    </TableRow>
                    <TableRow className="border-border/50 hover:bg-muted/10">
                      <TableCell className="font-medium">Lifetime Wins</TableCell>
                      <TableCell>850+</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Buy Box */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-xl sticky top-24 space-y-6">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-sm text-muted-foreground block mb-1">Total Price</span>
                <span className="text-4xl font-bold font-display">$450.00</span>
              </div>
              <div className="text-right">
                <Badge className="bg-green-500/90 hover:bg-green-500 text-white border-0 gap-1 mb-1">
                  <Zap className="h-3 w-3 fill-current" /> Instant Delivery
                </Badge>
                <div className="text-xs font-mono text-primary">~445.50 USDT</div>
              </div>
            </div>

            <Separator className="bg-white/5" />
            
            <div className="space-y-3">
               <div className="flex items-center gap-2 text-sm">
                 <CheckCircle2 className="h-4 w-4 text-green-500" />
                 <span>Secure Escrow Protection</span>
               </div>
               <div className="flex items-center gap-2 text-sm">
                 <CheckCircle2 className="h-4 w-4 text-green-500" />
                 <span>Identity Verified Seller</span>
               </div>
               <div className="flex items-center gap-2 text-sm">
                 <CheckCircle2 className="h-4 w-4 text-green-500" />
                 <span>Money Back Guarantee</span>
               </div>
            </div>

            <Button className="w-full h-12 text-lg font-bold bg-primary hover:bg-primary/90 text-background">
              Buy Now Securely
            </Button>
            
            <Button variant="outline" className="w-full border-white/10 hover:bg-white/5">
              Make an Offer
            </Button>
            
            <p className="text-xs text-center text-muted-foreground">
              Funds are held in escrow until you confirm receipt of the account.
            </p>
          </div>

          {/* Seller Card */}
          <div className="border border-border/50 bg-card/40 p-6 rounded-xl space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Seller Information</h3>
            
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12 border border-border">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Pro" />
                <AvatarFallback>PG</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-bold flex items-center gap-1">
                  ProGamer123 <ShieldCheck className="h-4 w-4 text-primary" />
                </div>
                <div className="text-xs text-muted-foreground">Member since 2024</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-sm">
               <div className="bg-background/50 p-2 rounded border border-white/5">
                 <div className="font-bold text-foreground">98%</div>
                 <div className="text-[10px] text-muted-foreground">Rating</div>
               </div>
               <div className="bg-background/50 p-2 rounded border border-white/5">
                 <div className="font-bold text-foreground">142</div>
                 <div className="text-[10px] text-muted-foreground">Sold</div>
               </div>
               <div className="bg-background/50 p-2 rounded border border-white/5">
                 <div className="font-bold text-green-500">1h</div>
                 <div className="text-[10px] text-muted-foreground">Response</div>
               </div>
            </div>
            
            <Button variant="ghost" className="w-full text-xs h-8">View Profile & Listings</Button>
          </div>
        </div>

      </div>
    </div>
  );
}

// Helper component
function UsersCount() {
    return <Users className="h-4 w-4" />;
}
import { Users } from "lucide-react";

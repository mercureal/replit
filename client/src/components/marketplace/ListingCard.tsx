import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, ShieldCheck, Zap } from "lucide-react";
import { Link } from "wouter";

interface ListingCardProps {
  id: string;
  title: string;
  price: number;
  image: string;
  category: string;
  seller: {
    name: string;
    avatar: string;
    rating: number;
    verified: boolean;
  };
  tags: string[];
  instantDelivery?: boolean;
}

export function ListingCard({ id, title, price, image, category, seller, tags, instantDelivery }: ListingCardProps) {
  return (
    <Link href={`/listing/${id}`}>
      <div className="group cursor-pointer">
        <Card className="overflow-hidden border-border/50 bg-card/40 hover:bg-card/60 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.1)] h-full flex flex-col">
          <div className="relative aspect-video overflow-hidden">
            <img 
              src={image} 
              alt={title} 
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-2 left-2 flex gap-1">
              <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm text-xs border border-white/10">
                {category}
              </Badge>
              {instantDelivery && (
                <Badge className="bg-green-500/90 hover:bg-green-500 text-white border-0 gap-1">
                  <Zap className="h-3 w-3 fill-current" /> Instant
                </Badge>
              )}
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
              <div className="flex justify-between items-end">
                <span className="text-2xl font-bold font-display text-white drop-shadow-md">
                  ${price.toFixed(2)}
                </span>
                <span className="text-xs text-primary font-mono bg-primary/10 px-1.5 py-0.5 rounded border border-primary/20">
                  {(price * 0.99).toFixed(2)} USDT
                </span>
              </div>
            </div>
          </div>
          
          <CardContent className="p-4 flex-grow">
            <h3 className="font-bold text-lg leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">
              {title}
            </h3>
            
            <div className="flex flex-wrap gap-1 mb-3">
              {tags.slice(0, 3).map((tag) => (
                <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-secondary/10 text-secondary border border-secondary/20">
                  {tag}
                </span>
              ))}
              {tags.length > 3 && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                  +{tags.length - 3}
                </span>
              )}
            </div>
          </CardContent>

          <CardFooter className="p-4 pt-0 border-t border-white/5 flex items-center justify-between mt-auto">
            <div className="flex items-center gap-2 pt-3">
              <Avatar className="h-6 w-6 border border-border">
                <AvatarImage src={seller.avatar} />
                <AvatarFallback>{seller.name[0]}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-xs font-medium flex items-center gap-1">
                  {seller.name}
                  {seller.verified && <ShieldCheck className="h-3 w-3 text-primary" />}
                </span>
                <span className="text-[10px] text-muted-foreground flex items-center">
                  <Star className="h-3 w-3 text-yellow-500 mr-0.5 fill-current" /> {seller.rating}
                </span>
              </div>
            </div>
          </CardFooter>
        </Card>
      </div>
    </Link>
  );
}

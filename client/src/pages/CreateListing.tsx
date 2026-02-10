import { Navbar } from "@/components/marketplace/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Upload, DollarSign, Lock, AlertCircle, Plus } from "lucide-react";

export function CreateListing() {
  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold font-display">Create New Listing</h1>
            <p className="text-muted-foreground">Fill in the details to sell your digital asset securely.</p>
          </div>
          <Button variant="outline">Save Draft</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            {/* Basic Info */}
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>Describe what you are selling clearly.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Listing Title</Label>
                  <Input placeholder="e.g., Fortnite Account Level 200 + Black Knight" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gaming">Gaming</SelectItem>
                        <SelectItem value="social">Social Media</SelectItem>
                        <SelectItem value="streaming">Streaming</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Platform/Game</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fortnite">Fortnite</SelectItem>
                        <SelectItem value="valorant">Valorant</SelectItem>
                        <SelectItem value="cod">Call of Duty</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea placeholder="Describe the account details, skins, rank, etc..." className="min-h-[150px]" />
                </div>
                
                <div className="space-y-2">
                  <Label>Tags</Label>
                  <div className="flex gap-2">
                    <Input placeholder="Add a tag..." className="max-w-[200px]" />
                    <Button variant="outline" size="icon"><Plus className="h-4 w-4" /></Button>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <div className="bg-secondary/10 text-secondary text-xs px-2 py-1 rounded border border-secondary/20 flex items-center gap-1">
                      Full Access <span className="cursor-pointer hover:text-white">×</span>
                    </div>
                    <div className="bg-secondary/10 text-secondary text-xs px-2 py-1 rounded border border-secondary/20 flex items-center gap-1">
                      Rare <span className="cursor-pointer hover:text-white">×</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Media */}
            <Card className="border-border/50 bg-card/30">
              <CardHeader>
                <CardTitle>Screenshots & Proof</CardTitle>
                <CardDescription>Upload high-quality images of the account stats and inventory.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-white/10 rounded-lg p-10 flex flex-col items-center justify-center text-center hover:bg-white/5 transition-colors cursor-pointer">
                   <div className="bg-primary/10 p-3 rounded-full mb-4">
                     <Upload className="h-6 w-6 text-primary" />
                   </div>
                   <h3 className="font-bold text-sm">Click to upload or drag and drop</h3>
                   <p className="text-xs text-muted-foreground mt-1">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                </div>
              </CardContent>
            </Card>

            {/* Credentials - Secure Field */}
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Lock className="h-5 w-5" /> Account Credentials
                </CardTitle>
                <CardDescription>
                  These details will be encrypted and only revealed to the buyer after payment is secured in escrow.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Login Email/Username</Label>
                    <Input type="text" placeholder="username" />
                  </div>
                  <div className="space-y-2">
                    <Label>Password</Label>
                    <Input type="password" placeholder="••••••••" />
                  </div>
                </div>
                <div className="bg-background/50 p-3 rounded border border-white/5 text-xs text-muted-foreground flex gap-2">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  Make sure 2FA is disabled or provide the backup codes in the description to ensure smooth handover.
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Pricing Sidebar */}
          <div className="space-y-6">
            <Card className="glass-card border-border/50 sticky top-24">
              <CardHeader>
                <CardTitle>Pricing & Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                 <div className="space-y-2">
                   <Label>Price (USD)</Label>
                   <div className="relative">
                     <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                     <Input type="number" placeholder="0.00" className="pl-9 text-lg font-bold font-mono" />
                   </div>
                   <div className="text-xs text-muted-foreground text-right">
                     Fee (5%): $0.00
                   </div>
                 </div>

                 <Separator className="bg-white/5" />

                 <div className="flex items-center justify-between">
                   <div className="space-y-0.5">
                     <Label className="text-base">Instant Delivery</Label>
                     <p className="text-xs text-muted-foreground">
                       Auto-send credentials upon payment
                     </p>
                   </div>
                   <Switch />
                 </div>
                 
                 <Button className="w-full bg-primary text-background hover:bg-primary/90 font-bold h-12">
                   Publish Listing
                 </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

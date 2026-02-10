import { Navbar } from "@/components/marketplace/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, History, CreditCard, Bitcoin } from "lucide-react";

export function Wallet() {
  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold font-display mb-8">My Wallet</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Balance Cards */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="glass-card border-primary/20 bg-primary/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <WalletIcon className="h-5 w-5" />
                  <span className="font-bold tracking-wider uppercase text-xs">Total Balance</span>
                </div>
                <div className="text-4xl font-bold font-display mb-1">$1,240.50</div>
                <div className="text-sm font-mono text-muted-foreground">≈ 1,225.00 USDT</div>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  <Button className="w-full bg-primary text-background hover:bg-primary/90 font-bold">
                    <ArrowDownLeft className="mr-2 h-4 w-4" /> Deposit
                  </Button>
                  <Button variant="outline" className="w-full border-primary/20 text-primary hover:bg-primary/10">
                    <ArrowUpRight className="mr-2 h-4 w-4" /> Withdraw
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/40">
              <CardHeader>
                <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground">Payment Methods</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded bg-background/50 border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded bg-blue-500/20 flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">Visa ending in 4242</div>
                      <div className="text-xs text-muted-foreground">Expires 12/28</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">Edit</Button>
                </div>
                
                <div className="flex items-center justify-between p-3 rounded bg-background/50 border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded bg-orange-500/20 flex items-center justify-center">
                      <Bitcoin className="h-5 w-5 text-orange-500" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">Crypto Wallet</div>
                      <div className="text-xs text-muted-foreground">0x3f...8a22</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">Edit</Button>
                </div>
                
                <Button variant="outline" size="sm" className="w-full border-dashed border-white/10 hover:border-white/20">
                  + Add Payment Method
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Transactions */}
          <div className="lg:col-span-2">
            <Card className="border-border/50 bg-card/30 h-full">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5" /> Transaction History
                </CardTitle>
                <Tabs defaultValue="all" className="w-[300px]">
                  <TabsList className="grid w-full grid-cols-3 bg-muted/20">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="in">In</TabsTrigger>
                    <TabsTrigger value="out">Out</TabsTrigger>
                  </TabsList>
                </Tabs>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-border/50 hover:bg-transparent">
                      <TableHead>Type</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { type: "Purchase", desc: "Fortnite OG Account (Escrow)", date: "Feb 10, 2025", amount: "-$450.00", status: "Pending" },
                      { type: "Deposit", desc: "USDT Deposit", date: "Feb 08, 2025", amount: "+$1,000.00", status: "Completed" },
                      { type: "Sale", desc: "Netflix Subscription (Escrow Released)", date: "Feb 05, 2025", amount: "+$45.00", status: "Completed" },
                      { type: "Withdrawal", desc: "Withdrawal to Bank", date: "Jan 28, 2025", amount: "-$250.00", status: "Completed" },
                    ].map((tx, i) => (
                      <TableRow key={i} className="border-border/50 hover:bg-muted/5">
                        <TableCell>
                           <span className={`text-xs px-2 py-1 rounded font-bold ${
                             tx.type === 'Deposit' || tx.type === 'Sale' 
                               ? 'bg-green-500/10 text-green-500' 
                               : 'bg-red-500/10 text-red-500'
                           }`}>
                             {tx.type}
                           </span>
                        </TableCell>
                        <TableCell className="font-medium">{tx.desc}</TableCell>
                        <TableCell className="text-muted-foreground text-sm">{tx.date}</TableCell>
                        <TableCell className={`text-right font-mono ${
                             tx.amount.startsWith('+') 
                               ? 'text-green-500' 
                               : 'text-foreground'
                           }`}>
                          {tx.amount}
                        </TableCell>
                        <TableCell className="text-right">
                          <span className={`text-xs ${tx.status === 'Pending' ? 'text-yellow-500' : 'text-muted-foreground'}`}>
                            {tx.status}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

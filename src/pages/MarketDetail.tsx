import { useParams, Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  TrendingUp,
  BarChart3,
  Users,
  Clock,
  Share2,
  BookmarkPlus,
  Info,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { useState } from "react";

const mockPriceHistory = [
  { time: "Mar 1", yes: 52 },
  { time: "Mar 8", yes: 55 },
  { time: "Mar 15", yes: 48 },
  { time: "Mar 22", yes: 58 },
  { time: "Mar 29", yes: 61 },
  { time: "Apr 5", yes: 64 },
  { time: "Apr 10", yes: 67 },
];

const mockOrderbook = {
  bids: [
    { price: 66, size: 12400 },
    { price: 65, size: 8200 },
    { price: 64, size: 15600 },
    { price: 63, size: 5800 },
    { price: 62, size: 21000 },
  ],
  asks: [
    { price: 68, size: 9800 },
    { price: 69, size: 14200 },
    { price: 70, size: 7600 },
    { price: 71, size: 18400 },
    { price: 72, size: 6200 },
  ],
};

const mockTrades = [
  { time: "2m ago", side: "buy", amount: "$2,400", price: "67¢", user: "0x8f2...a4c" },
  { time: "5m ago", side: "sell", amount: "$1,100", price: "66¢", user: "0x3d1...e7f" },
  { time: "8m ago", side: "buy", amount: "$5,800", price: "66¢", user: "0xb42...9d2" },
  { time: "12m ago", side: "buy", amount: "$800", price: "65¢", user: "0x1a9...c3b" },
  { time: "18m ago", side: "sell", amount: "$3,200", price: "65¢", user: "0x7e5...f8a" },
];

const MarketDetail = () => {
  const { id } = useParams();
  const [orderType, setOrderType] = useState<"buy" | "sell">("buy");
  const [outcome, setOutcome] = useState<"yes" | "no">("yes");
  const [amount, setAmount] = useState("");

  const maxBid = Math.max(...mockOrderbook.bids.map((b) => b.size));
  const maxAsk = Math.max(...mockOrderbook.asks.map((a) => a.size));

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main className="container py-6 space-y-6">
        {/* Back */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          All Markets
        </Link>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column: Market Info + Chart + Orderbook */}
          <div className="lg:col-span-2 space-y-6">
            {/* Market Header */}
            <div className="rounded-2xl border border-border/40 bg-card p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-primary/8 px-3 py-1 text-xs font-semibold text-primary ring-1 ring-primary/15">
                      Politics
                    </span>
                    <span className="flex items-center gap-1 text-xs font-medium text-prob-yes">
                      <TrendingUp className="h-3 w-3" />
                      +5.2% today
                    </span>
                  </div>
                  <h1 className="text-2xl font-bold text-foreground leading-tight">
                    Will the Federal Reserve cut interest rates before September 2025?
                  </h1>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                    This market resolves Yes if the Federal Open Market Committee announces a
                    reduction in the federal funds rate at any scheduled meeting before
                    September 1, 2025.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground pt-2 border-t border-border/30">
                <span className="flex items-center gap-1.5">
                  <BarChart3 className="h-3.5 w-3.5" />
                  $12.4M volume
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" />
                  14,208 traders
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  Ends Sep 1, 2025
                </span>
                <div className="flex items-center gap-2 ml-auto">
                  <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground h-8">
                    <Share2 className="h-3.5 w-3.5" />
                    Share
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground h-8">
                    <BookmarkPlus className="h-3.5 w-3.5" />
                    Save
                  </Button>
                </div>
              </div>
            </div>

            {/* Price Chart */}
            <div className="rounded-2xl border border-border/40 bg-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-foreground">Price History</h3>
                <div className="flex items-center gap-1">
                  {["1D", "1W", "1M", "ALL"].map((period) => (
                    <button
                      key={period}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                        period === "1M"
                          ? "bg-secondary text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>
              {/* Simple visual chart */}
              <div className="h-48 flex items-end gap-1">
                {mockPriceHistory.map((point, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-md bg-prob-yes/20 border-t-2 border-prob-yes transition-all duration-300 hover:bg-prob-yes/30"
                      style={{ height: `${(point.yes / 100) * 160}px` }}
                    />
                    <span className="text-[9px] text-muted-foreground">{point.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Book + Recent Trades */}
            <div className="grid gap-4 md:grid-cols-2">
              {/* Order Book */}
              <div className="rounded-2xl border border-border/40 bg-card p-5">
                <h3 className="text-sm font-semibold text-foreground mb-4">Order Book</h3>
                <div className="space-y-1">
                  {/* Asks (reversed) */}
                  {[...mockOrderbook.asks].reverse().map((ask, i) => (
                    <div key={`ask-${i}`} className="relative flex items-center justify-between text-xs py-1.5 px-2 rounded">
                      <div
                        className="absolute inset-0 rounded bg-prob-no/8"
                        style={{ width: `${(ask.size / maxAsk) * 100}%`, right: 0, left: "auto" }}
                      />
                      <span className="relative font-mono text-prob-no">{ask.price}¢</span>
                      <span className="relative font-mono text-muted-foreground">
                        ${(ask.size / 1000).toFixed(1)}K
                      </span>
                    </div>
                  ))}
                  {/* Spread */}
                  <div className="flex items-center justify-center py-2 text-[11px] font-medium text-muted-foreground border-y border-border/30">
                    Spread: 2¢
                  </div>
                  {/* Bids */}
                  {mockOrderbook.bids.map((bid, i) => (
                    <div key={`bid-${i}`} className="relative flex items-center justify-between text-xs py-1.5 px-2 rounded">
                      <div
                        className="absolute inset-0 rounded bg-prob-yes/8"
                        style={{ width: `${(bid.size / maxBid) * 100}%` }}
                      />
                      <span className="relative font-mono text-prob-yes">{bid.price}¢</span>
                      <span className="relative font-mono text-muted-foreground">
                        ${(bid.size / 1000).toFixed(1)}K
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Trades */}
              <div className="rounded-2xl border border-border/40 bg-card p-5">
                <h3 className="text-sm font-semibold text-foreground mb-4">Recent Trades</h3>
                <div className="space-y-0.5">
                  {mockTrades.map((trade, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between py-2.5 text-xs border-b border-border/20 last:border-0"
                    >
                      <div className="flex items-center gap-2">
                        {trade.side === "buy" ? (
                          <ArrowUpRight className="h-3.5 w-3.5 text-prob-yes" />
                        ) : (
                          <ArrowDownRight className="h-3.5 w-3.5 text-prob-no" />
                        )}
                        <span className="font-mono text-muted-foreground">{trade.user}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-foreground">{trade.amount}</span>
                        <span className="font-mono text-muted-foreground">{trade.price}</span>
                        <span className="text-muted-foreground/60">{trade.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Resolution Details */}
            <div className="rounded-2xl border border-border/40 bg-card p-6">
              <div className="flex items-center gap-2 mb-3">
                <Info className="h-4 w-4 text-muted-foreground" />
                <h3 className="text-sm font-semibold text-foreground">Resolution Details</h3>
              </div>
              <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  This market will resolve to <strong className="text-foreground">Yes</strong> if the
                  Federal Open Market Committee (FOMC) announces a reduction of the target federal
                  funds rate at any of its scheduled meetings before September 1, 2025.
                </p>
                <p>
                  The resolution source is the official FOMC press release published on the Federal
                  Reserve's website following each meeting.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Trading Panel */}
          <div className="space-y-4">
            <div className="sticky top-20 space-y-4">
              {/* Trade Card */}
              <div className="rounded-2xl border border-border/40 bg-card p-5 space-y-5">
                {/* Outcome selector */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setOutcome("yes")}
                    className={`flex flex-col items-center gap-1 rounded-xl py-4 text-center transition-all ${
                      outcome === "yes"
                        ? "bg-prob-yes/15 ring-1 ring-prob-yes/30"
                        : "bg-secondary hover:bg-secondary/80"
                    }`}
                  >
                    <span className={`text-xs font-medium ${outcome === "yes" ? "text-prob-yes" : "text-muted-foreground"}`}>
                      Yes
                    </span>
                    <span className={`font-mono text-2xl font-bold ${outcome === "yes" ? "text-prob-yes" : "text-foreground"}`}>
                      67¢
                    </span>
                  </button>
                  <button
                    onClick={() => setOutcome("no")}
                    className={`flex flex-col items-center gap-1 rounded-xl py-4 text-center transition-all ${
                      outcome === "no"
                        ? "bg-prob-no/15 ring-1 ring-prob-no/30"
                        : "bg-secondary hover:bg-secondary/80"
                    }`}
                  >
                    <span className={`text-xs font-medium ${outcome === "no" ? "text-prob-no" : "text-muted-foreground"}`}>
                      No
                    </span>
                    <span className={`font-mono text-2xl font-bold ${outcome === "no" ? "text-prob-no" : "text-foreground"}`}>
                      33¢
                    </span>
                  </button>
                </div>

                {/* Buy/Sell toggle */}
                <div className="flex rounded-xl bg-secondary p-1">
                  <button
                    onClick={() => setOrderType("buy")}
                    className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all ${
                      orderType === "buy"
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Buy
                  </button>
                  <button
                    onClick={() => setOrderType("sell")}
                    className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all ${
                      orderType === "sell"
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Sell
                  </button>
                </div>

                {/* Amount */}
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">Amount (USDC)</label>
                  <div className="flex items-center rounded-xl bg-secondary px-4 py-3 ring-1 ring-border/40 focus-within:ring-primary/30">
                    <span className="text-sm text-muted-foreground mr-2">$</span>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="flex-1 bg-transparent text-lg font-semibold text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
                    />
                    <button className="text-xs font-medium text-primary hover:text-primary/80 transition-colors">
                      MAX
                    </button>
                  </div>
                  <div className="flex justify-between text-[11px] text-muted-foreground">
                    <span>Est. shares: {amount ? Math.floor(Number(amount) / 0.67) : 0}</span>
                    <span>Avg. price: 67¢</span>
                  </div>
                </div>

                {/* Potential return */}
                {amount && Number(amount) > 0 && (
                  <div className="rounded-xl bg-prob-yes/5 border border-prob-yes/10 p-3 space-y-1">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Potential return</span>
                      <span className="font-medium text-prob-yes">
                        ${(Number(amount) / 0.67 - Number(amount)).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>ROI</span>
                      <span className="font-medium text-prob-yes">
                        {((1 / 0.67 - 1) * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                )}

                <Button
                  variant={outcome === "yes" ? "yes" : "no"}
                  className="w-full rounded-xl py-5 text-base font-bold"
                >
                  {orderType === "buy" ? "Buy" : "Sell"} {outcome === "yes" ? "Yes" : "No"}
                </Button>
              </div>

              {/* Market Stats */}
              <div className="rounded-2xl border border-border/40 bg-card p-5 space-y-3">
                <h3 className="text-sm font-semibold text-foreground">Market Info</h3>
                {[
                  { label: "Created", value: "Jan 15, 2025" },
                  { label: "End Date", value: "Sep 1, 2025" },
                  { label: "Liquidity", value: "$2.4M" },
                  { label: "24h Volume", value: "$842K" },
                  { label: "Resolution", value: "Official FOMC" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-medium text-foreground">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MarketDetail;

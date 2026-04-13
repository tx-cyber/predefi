import SiteHeader from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Wallet,
  BarChart3,
  Clock,
  Activity,
} from "lucide-react";
import { useState } from "react";

const positions = [
  {
    market: "Fed Rate Cut before Sep 2025",
    outcome: "Yes",
    shares: 450,
    avgPrice: 0.52,
    currentPrice: 0.67,
    value: 301.5,
    pnl: 67.5,
    pnlPercent: 28.8,
  },
  {
    market: "Bitcoin exceeds $150K by 2025",
    outcome: "Yes",
    shares: 200,
    avgPrice: 0.35,
    currentPrice: 0.42,
    value: 84.0,
    pnl: 14.0,
    pnlPercent: 20.0,
  },
  {
    market: "GPT-5 released before July 2025",
    outcome: "No",
    shares: 150,
    avgPrice: 0.22,
    currentPrice: 0.29,
    value: 43.5,
    pnl: 10.5,
    pnlPercent: 31.8,
  },
  {
    market: "Musk steps down as Tesla CEO",
    outcome: "Yes",
    shares: 300,
    avgPrice: 0.2,
    currentPrice: 0.15,
    value: 45.0,
    pnl: -15.0,
    pnlPercent: -25.0,
  },
];

const tradeHistory = [
  { time: "Apr 10, 14:32", market: "Fed Rate Cut", side: "Buy", outcome: "Yes", amount: "$150", price: "67¢", status: "Filled" },
  { time: "Apr 9, 09:15", market: "Bitcoin $150K", side: "Buy", outcome: "Yes", amount: "$80", price: "41¢", status: "Filled" },
  { time: "Apr 8, 18:44", market: "GPT-5 Release", side: "Sell", outcome: "Yes", amount: "$120", price: "72¢", status: "Filled" },
  { time: "Apr 7, 11:22", market: "Musk Tesla CEO", side: "Buy", outcome: "Yes", amount: "$60", price: "18¢", status: "Filled" },
  { time: "Apr 5, 16:08", market: "Fed Rate Cut", side: "Buy", outcome: "Yes", amount: "$200", price: "58¢", status: "Filled" },
];

const Portfolio = () => {
  const [tab, setTab] = useState<"positions" | "history">("positions");

  const totalValue = positions.reduce((sum, p) => sum + p.value, 0);
  const totalPnl = positions.reduce((sum, p) => sum + p.pnl, 0);
  const totalPnlPercent = ((totalPnl / (totalValue - totalPnl)) * 100);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main className="container py-6 space-y-6">
        {/* Portfolio Header */}
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-foreground">Portfolio</h1>
          <p className="text-sm text-muted-foreground">Track your positions and trading activity</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Portfolio Value",
              value: `$${totalValue.toFixed(2)}`,
              icon: Wallet,
              change: null,
            },
            {
              label: "Total P&L",
              value: `${totalPnl >= 0 ? "+" : ""}$${totalPnl.toFixed(2)}`,
              icon: TrendingUp,
              change: `${totalPnlPercent >= 0 ? "+" : ""}${totalPnlPercent.toFixed(1)}%`,
              positive: totalPnl >= 0,
            },
            {
              label: "Active Positions",
              value: positions.length.toString(),
              icon: BarChart3,
              change: null,
            },
            {
              label: "Win Rate",
              value: "75%",
              icon: Activity,
              change: "3 of 4",
            },
          ].map(({ label, value, icon: Icon, change, positive }) => (
            <div
              key={label}
              className="rounded-2xl border border-border/40 bg-card p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/8">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
              </div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground mb-1">
                {label}
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-foreground">{value}</span>
                {change && (
                  <span className={`text-xs font-medium ${positive !== undefined ? (positive ? "text-prob-yes" : "text-prob-no") : "text-muted-foreground"}`}>
                    {change}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="space-y-4">
          <div className="flex items-center gap-1 rounded-xl bg-secondary p-1 w-fit">
            <button
              onClick={() => setTab("positions")}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                tab === "positions"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Open Positions
            </button>
            <button
              onClick={() => setTab("history")}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                tab === "history"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Trade History
            </button>
          </div>

          {tab === "positions" ? (
            <div className="rounded-2xl border border-border/40 bg-card overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-4 border-b border-border/30 px-5 py-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                <div className="col-span-4">Market</div>
                <div className="col-span-1 text-center">Side</div>
                <div className="col-span-1 text-right">Shares</div>
                <div className="col-span-2 text-right">Avg / Current</div>
                <div className="col-span-2 text-right">Value</div>
                <div className="col-span-2 text-right">P&L</div>
              </div>
              {/* Rows */}
              {positions.map((pos, i) => (
                <div
                  key={i}
                  className="grid grid-cols-12 gap-4 items-center border-b border-border/15 px-5 py-4 text-sm hover:bg-secondary/30 transition-colors last:border-0"
                >
                  <div className="col-span-4 font-medium text-foreground truncate">
                    {pos.market}
                  </div>
                  <div className="col-span-1 text-center">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      pos.outcome === "Yes"
                        ? "bg-prob-yes/10 text-prob-yes"
                        : "bg-prob-no/10 text-prob-no"
                    }`}>
                      {pos.outcome}
                    </span>
                  </div>
                  <div className="col-span-1 text-right font-mono text-muted-foreground">
                    {pos.shares}
                  </div>
                  <div className="col-span-2 text-right font-mono text-muted-foreground">
                    {(pos.avgPrice * 100).toFixed(0)}¢ / {(pos.currentPrice * 100).toFixed(0)}¢
                  </div>
                  <div className="col-span-2 text-right font-mono font-medium text-foreground">
                    ${pos.value.toFixed(2)}
                  </div>
                  <div className="col-span-2 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {pos.pnl >= 0 ? (
                        <ArrowUpRight className="h-3.5 w-3.5 text-prob-yes" />
                      ) : (
                        <ArrowDownRight className="h-3.5 w-3.5 text-prob-no" />
                      )}
                      <span className={`font-mono font-medium ${pos.pnl >= 0 ? "text-prob-yes" : "text-prob-no"}`}>
                        {pos.pnl >= 0 ? "+" : ""}${pos.pnl.toFixed(2)}
                      </span>
                      <span className={`text-[11px] ${pos.pnl >= 0 ? "text-prob-yes/60" : "text-prob-no/60"}`}>
                        ({pos.pnlPercent >= 0 ? "+" : ""}{pos.pnlPercent.toFixed(1)}%)
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-border/40 bg-card overflow-hidden">
              <div className="grid grid-cols-12 gap-4 border-b border-border/30 px-5 py-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                <div className="col-span-2">Time</div>
                <div className="col-span-3">Market</div>
                <div className="col-span-1 text-center">Side</div>
                <div className="col-span-1 text-center">Outcome</div>
                <div className="col-span-2 text-right">Amount</div>
                <div className="col-span-1 text-right">Price</div>
                <div className="col-span-2 text-right">Status</div>
              </div>
              {tradeHistory.map((trade, i) => (
                <div
                  key={i}
                  className="grid grid-cols-12 gap-4 items-center border-b border-border/15 px-5 py-4 text-sm hover:bg-secondary/30 transition-colors last:border-0"
                >
                  <div className="col-span-2 text-xs text-muted-foreground flex items-center gap-1.5">
                    <Clock className="h-3 w-3" />
                    {trade.time}
                  </div>
                  <div className="col-span-3 font-medium text-foreground truncate">
                    {trade.market}
                  </div>
                  <div className="col-span-1 text-center">
                    <span className={`text-xs font-semibold ${trade.side === "Buy" ? "text-prob-yes" : "text-prob-no"}`}>
                      {trade.side}
                    </span>
                  </div>
                  <div className="col-span-1 text-center text-xs text-muted-foreground">
                    {trade.outcome}
                  </div>
                  <div className="col-span-2 text-right font-mono text-foreground">
                    {trade.amount}
                  </div>
                  <div className="col-span-1 text-right font-mono text-muted-foreground">
                    {trade.price}
                  </div>
                  <div className="col-span-2 text-right">
                    <span className="inline-flex rounded-full bg-prob-yes/8 px-2.5 py-0.5 text-[11px] font-medium text-prob-yes">
                      {trade.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Portfolio;

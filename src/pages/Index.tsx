import SiteHeader from "@/components/SiteHeader";
import StatsBar from "@/components/StatsBar";
import FeaturedMarket from "@/components/FeaturedMarket";
import CategoryFilter from "@/components/CategoryFilter";
import MarketCard from "@/components/MarketCard";
import Logo from "@/components/Logo";
import {
  Landmark,
  Bitcoin,
  Cpu,
  Trophy,
  Globe,
  Briefcase,
} from "lucide-react";

const markets = [
  {
    id: "btc-150k-2025",
    title: "Will Bitcoin exceed $150,000 by end of 2025?",
    category: "Crypto",
    categoryIcon: <Bitcoin className="h-3 w-3" />,
    yesPrice: 0.42,
    noPrice: 0.58,
    volume: "$8.2M",
    traders: 9841,
    endDate: "Dec 31",
    trending: "up" as const,
    featured: true,
  },
  {
    id: "musk-tesla-ceo",
    title: "Will Elon Musk step down as CEO of Tesla before 2026?",
    category: "Business",
    categoryIcon: <Briefcase className="h-3 w-3" />,
    yesPrice: 0.15,
    noPrice: 0.85,
    volume: "$3.1M",
    traders: 5420,
    endDate: "Dec 31",
    trending: "down" as const,
  },
  {
    id: "gpt5-release",
    title: "Will GPT-5 be released before July 2025?",
    category: "Tech",
    categoryIcon: <Cpu className="h-3 w-3" />,
    yesPrice: 0.71,
    noPrice: 0.29,
    volume: "$5.7M",
    traders: 12300,
    endDate: "Jul 1",
    trending: "up" as const,
  },
  {
    id: "us-recession-2025",
    title: "Will the US enter a recession in 2025?",
    category: "Politics",
    categoryIcon: <Landmark className="h-3 w-3" />,
    yesPrice: 0.38,
    noPrice: 0.62,
    volume: "$14.8M",
    traders: 22100,
    endDate: "Dec 31",
  },
  {
    id: "afc-superbowl",
    title: "Will a team from the AFC win Super Bowl LX?",
    category: "Sports",
    categoryIcon: <Trophy className="h-3 w-3" />,
    yesPrice: 0.53,
    noPrice: 0.47,
    volume: "$2.9M",
    traders: 4210,
    endDate: "Feb 8",
    trending: "up" as const,
  },
  {
    id: "eu-ai-regulation",
    title: "Will the EU pass comprehensive AI regulation by 2026?",
    category: "World",
    categoryIcon: <Globe className="h-3 w-3" />,
    yesPrice: 0.82,
    noPrice: 0.18,
    volume: "$1.4M",
    traders: 3100,
    endDate: "Dec 31",
  },
  {
    id: "eth-10k",
    title: "Will Ethereum move to $10,000 before Bitcoin hits $200K?",
    category: "Crypto",
    categoryIcon: <Bitcoin className="h-3 w-3" />,
    yesPrice: 0.24,
    noPrice: 0.76,
    volume: "$6.3M",
    traders: 7890,
    endDate: "Dec 31",
    trending: "down" as const,
  },
  {
    id: "starship-orbital",
    title: "Will SpaceX Starship complete an orbital flight by June 2025?",
    category: "Tech",
    categoryIcon: <Cpu className="h-3 w-3" />,
    yesPrice: 0.88,
    noPrice: 0.12,
    volume: "$4.1M",
    traders: 6540,
    endDate: "Jun 30",
    trending: "up" as const,
    featured: true,
  },
  {
    id: "china-gdp-5",
    title: "Will China's GDP growth exceed 5% in 2025?",
    category: "World",
    categoryIcon: <Globe className="h-3 w-3" />,
    yesPrice: 0.45,
    noPrice: 0.55,
    volume: "$2.2M",
    traders: 3890,
    endDate: "Dec 31",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main className="container py-6 space-y-8">
        <StatsBar />
        <FeaturedMarket />

        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
              <Logo className="h-5 w-5 text-primary" />
              Popular Markets
            </h2>
          </div>

          <CategoryFilter />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {markets.map((market, i) => (
              <div
                key={market.id}
                className="animate-slide-in"
                style={{ animationDelay: `${i * 40}ms`, animationFillMode: "backwards" }}
              >
                <MarketCard {...market} />
              </div>
            ))}
          </div>
        </div>

        <footer className="border-t border-border/30 pt-8 pb-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Logo className="h-4 w-4 text-primary" />
              <span className="font-bold text-foreground">Predefi</span>
              <span className="text-muted-foreground/60">·</span>
              <span>Decentralized Prediction Markets</span>
            </div>
            <div className="flex items-center gap-6 text-xs text-muted-foreground">
              <a href="#" className="transition-colors hover:text-foreground">Terms</a>
              <a href="#" className="transition-colors hover:text-foreground">Privacy</a>
              <a href="#" className="transition-colors hover:text-foreground">Docs</a>
              <a href="#" className="transition-colors hover:text-foreground">Discord</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Index;

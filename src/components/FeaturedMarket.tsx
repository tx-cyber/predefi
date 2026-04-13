import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, BarChart3, Users, Landmark } from "lucide-react";
import { Link } from "react-router-dom";

const FeaturedMarket = () => {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-primary/10 bg-card">
      {/* Subtle glow accent */}
      <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-primary/3 blur-2xl" />

      <div className="relative flex flex-col gap-6 p-6 md:flex-row md:items-center md:p-8">
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center gap-1.5 rounded-full bg-primary/8 px-3 py-1 text-xs font-semibold text-primary ring-1 ring-primary/15">
              <Landmark className="h-3 w-3" />
              Featured
            </span>
            <span className="flex items-center gap-1 text-xs font-medium text-prob-yes">
              <TrendingUp className="h-3 w-3" />
              +5.2%
            </span>
          </div>

          <h2 className="text-xl font-bold leading-tight text-foreground md:text-2xl lg:text-[1.65rem]">
            Will the Federal Reserve cut interest rates before September 2025?
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground max-w-lg">
            Resolves Yes if the FOMC announces a rate reduction at any scheduled meeting before September 1, 2025.
          </p>

          <div className="flex items-center gap-5 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <BarChart3 className="h-3.5 w-3.5" />
              $12.4M vol
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" />
              14,208
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 md:min-w-[200px]">
          <div className="text-center">
            <p className="mb-1.5 text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
              Probability
            </p>
            <p className="font-mono text-5xl font-extrabold text-prob-yes leading-none">
              67<span className="text-2xl text-prob-yes/60">¢</span>
            </p>
          </div>

          <div className="flex w-full gap-2">
            <Button variant="yes" className="flex-1 rounded-xl">
              Buy Yes
            </Button>
            <Button variant="no" className="flex-1 rounded-xl">
              Buy No
            </Button>
          </div>

          <Link to="/market/fed-rate-cut">
            <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground hover:text-primary">
              View Market <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FeaturedMarket;

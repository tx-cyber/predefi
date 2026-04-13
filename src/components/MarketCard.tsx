import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Clock, Users, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";

interface MarketCardProps {
  id?: string;
  title: string;
  category: string;
  categoryIcon: React.ReactNode;
  yesPrice: number;
  noPrice: number;
  volume: string;
  traders: number;
  endDate: string;
  trending?: "up" | "down";
  featured?: boolean;
}

const MarketCard = ({
  id,
  title,
  category,
  categoryIcon,
  yesPrice,
  noPrice,
  volume,
  traders,
  endDate,
  trending,
  featured,
}: MarketCardProps) => {
  const yesPercent = Math.round(yesPrice * 100);
  const noPercent = Math.round(noPrice * 100);
  const slug = id || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40);

  return (
    <Link to={`/market/${slug}`} className="block">
      <div
        className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 hover:border-primary/25 hover:glow-sm ${
          featured ? "border-primary/15 bg-card" : "border-border/40 bg-card"
        }`}
      >
        {featured && (
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        )}

        <div className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground">
                {categoryIcon}
                {category}
              </span>
              {featured && (
                <span className="rounded-full bg-primary/8 px-2 py-0.5 text-[11px] font-semibold text-primary ring-1 ring-primary/15">
                  Hot
                </span>
              )}
            </div>
            {trending && (
              <div
                className={`flex items-center gap-1 text-[11px] font-medium ${
                  trending === "up" ? "text-prob-yes" : "text-prob-no"
                }`}
              >
                {trending === "up" ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {trending === "up" ? "+3.2%" : "-1.8%"}
              </div>
            )}
          </div>

          <h3 className="mb-4 text-[15px] font-semibold leading-snug text-foreground group-hover:text-primary transition-colors duration-200 line-clamp-2">
            {title}
          </h3>

          {/* Probability bar */}
          <div className="mb-4">
            <div className="flex h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className="rounded-full bg-prob-yes transition-all duration-700"
                style={{ width: `${yesPercent}%` }}
              />
            </div>
          </div>

          {/* Yes/No buttons */}
          <div className="mb-4 grid grid-cols-2 gap-2">
            <Button
              variant="yes"
              size="sm"
              className="w-full justify-between text-sm rounded-xl"
              onClick={(e) => e.preventDefault()}
            >
              <span>Yes</span>
              <span className="font-mono font-bold">{yesPercent}¢</span>
            </Button>
            <Button
              variant="no"
              size="sm"
              className="w-full justify-between text-sm rounded-xl"
              onClick={(e) => e.preventDefault()}
            >
              <span>No</span>
              <span className="font-mono font-bold">{noPercent}¢</span>
            </Button>
          </div>

          {/* Footer stats */}
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <BarChart3 className="h-3 w-3" />
                {volume}
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                {traders.toLocaleString()}
              </span>
            </div>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {endDate}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MarketCard;

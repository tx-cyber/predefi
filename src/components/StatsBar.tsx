import { Activity, DollarSign, Users, Zap } from "lucide-react";

const stats = [
  { label: "Total Volume", value: "$284.5M", icon: DollarSign, change: "+12.4%" },
  { label: "Active Markets", value: "1,247", icon: Activity, change: "+34" },
  { label: "Traders", value: "89.2K", icon: Users, change: "+2.1K" },
  { label: "Resolved Today", value: "18", icon: Zap, change: "" },
];

const StatsBar = () => {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {stats.map(({ label, value, icon: Icon, change }) => (
        <div
          key={label}
          className="flex items-center gap-3 rounded-xl border border-border/50 bg-card p-4"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-bold text-foreground">{value}</span>
              {change && (
                <span className="text-xs font-medium text-prob-yes">{change}</span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;

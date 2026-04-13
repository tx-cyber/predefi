import { Button } from "@/components/ui/button";
import { Search, Wallet, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";

const navItems = [
  { label: "Markets", path: "/" },
  { label: "Portfolio", path: "/portfolio" },
];

const SiteHeader = () => {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 glass">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center">
              <Logo className="text-primary" />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-foreground">
              Predefi
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <button className="flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground">
              More <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-xl border border-border/60 bg-secondary/50 px-3.5 py-2 md:flex">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search markets..."
              className="w-44 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <kbd className="rounded border border-border/60 bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              ⌘K
            </kbd>
          </div>

          <Button variant="trade" size="sm" className="gap-2 rounded-xl">
            <Wallet className="h-4 w-4" />
            Connect
          </Button>
        </div>
      </div>
    </header>
  );
};

export default SiteHeader;

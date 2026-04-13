import { useState } from "react";
import {
  Globe,
  Landmark,
  Cpu,
  Trophy,
  Bitcoin,
  Sparkles,
  Flame,
  Briefcase,
} from "lucide-react";

const categories = [
  { id: "trending", label: "Trending", icon: Flame },
  { id: "all", label: "All", icon: Sparkles },
  { id: "politics", label: "Politics", icon: Landmark },
  { id: "crypto", label: "Crypto", icon: Bitcoin },
  { id: "tech", label: "Tech", icon: Cpu },
  { id: "sports", label: "Sports", icon: Trophy },
  { id: "world", label: "World", icon: Globe },
  { id: "business", label: "Business", icon: Briefcase },
];

interface CategoryFilterProps {
  onCategoryChange?: (category: string) => void;
}

const CategoryFilter = ({ onCategoryChange }: CategoryFilterProps) => {
  const [active, setActive] = useState("trending");

  const handleClick = (id: string) => {
    setActive(id);
    onCategoryChange?.(id);
  };

  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
      {categories.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => handleClick(id)}
          className={`flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
            active === id
              ? "bg-primary text-primary-foreground shadow-sm"
              : "bg-secondary text-secondary-foreground hover:bg-surface-hover hover:text-foreground"
          }`}
        >
          <Icon className="h-4 w-4" />
          {label}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;

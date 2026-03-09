import { Link, useLocation } from "react-router-dom";
import { BarChart3, Sparkles, Clock, Settings, Save, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AnalysisSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onSave: () => void;
}

const navItems = [
  { icon: BarChart3, label: "Analysis", active: true },
  { icon: Sparkles, label: "Simulation", active: false },
  { icon: Clock, label: "History", active: false },
  { icon: Settings, label: "Preferences", active: false },
];

const AnalysisSidebar = ({ collapsed, onToggle, onSave }: AnalysisSidebarProps) => {
  return (
    <aside
      className={`hidden lg:flex flex-col border-r border-border bg-card transition-all duration-300 ${
        collapsed ? "w-16" : "w-56"
      }`}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-border gap-2">
        <Link to="/" className="flex items-center gap-2" aria-label="SmileAI Home">
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" className="text-primary flex-shrink-0">
            <path
              d="M14 2C7.373 2 2 7.373 2 14s5.373 12 12 12 12-5.373 12-12S20.627 2 14 2z"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M8 16c0 0 2.5 4 6 4s6-4 6-4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          {!collapsed && <span className="text-lg font-bold text-foreground tracking-tight">SMILESIM</span>}
        </Link>
      </div>

      {/* Save Button */}
      <div className="px-3 pt-4">
        <Button
          variant="accent"
          size={collapsed ? "icon" : "sm"}
          className={collapsed ? "" : "w-full"}
          onClick={onSave}
          aria-label="Save plan"
        >
          <Save className="h-4 w-4" />
          {!collapsed && <span className="ml-2">Save Plan</span>}
        </Button>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-[12px] text-sm font-medium transition-colors ${
              item.active
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
            aria-label={item.label}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Collapse Toggle */}
      <div className="p-3 border-t border-border">
        <button
          onClick={onToggle}
          className="flex items-center justify-center w-full py-2 rounded-[12px] text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
    </aside>
  );
};

export default AnalysisSidebar;

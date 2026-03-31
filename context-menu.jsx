import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu, Heart, MessageSquare, Lightbulb, Settings, Star, X, Skull
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV_ITEMS = [
  { label: "Credits", icon: Star, path: "/credits", color: "#FF0033" },
  { label: "Support", icon: MessageSquare, path: "/support", color: "#8A2BE2" },
  { label: "Feedback", icon: Heart, path: "/feedback", color: "#EC4899" },
  { label: "Suggestions", icon: Lightbulb, path: "/suggestions", color: "#EAB308" },
  { label: "Blacklist Settings", icon: Settings, path: "/settings", color: "#71717A" },
];

export default function NavMenu() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleNav = (path) => {
    navigate(path);
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button className="menu-btn" data-testid="nav-menu-trigger">
          <Menu style={{ width: 22, height: 22 }} />
        </button>
      </SheetTrigger>
      <SheetContent
        side="right"
        style={{ background: "#050505", borderLeft: "1px solid #1F1F22" }}
      >
        <SheetHeader>
          <SheetTitle style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "'Orbitron', sans-serif", color: "#fff", fontSize: "1rem", letterSpacing: 2 }}>
            <Skull style={{ width: 20, height: 20, color: "#8A2BE2" }} />
            BGCRBLX
          </SheetTitle>
        </SheetHeader>
        <nav style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 24 }}>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                className="nav-link"
                onClick={() => handleNav(item.path)}
                data-testid={`nav-link-${item.path.slice(1)}`}
              >
                <Icon className="nav-link-icon" style={{ color: item.color }} />
                {item.label}
              </button>
            );
          })}
        </nav>
        <div style={{ position: "absolute", bottom: 24, left: 24, right: 24 }}>
          <div style={{ borderTop: "1px solid #1F1F22", paddingTop: 16 }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#555", textAlign: "center" }}>
              To protect you from Alts
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

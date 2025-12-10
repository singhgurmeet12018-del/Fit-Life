import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Dumbbell, 
  User, 
  Activity, 
  Menu 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useMobile } from "@/hooks/use-mobile";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const isMobile = useMobile();

  const navItems = [
    { href: "/", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/workouts", icon: Dumbbell, label: "Workouts" },
    { href: "/tracker", icon: Activity, label: "Tracker" },
    { href: "/profile", icon: User, label: "Profile" },
  ];

  const NavContent = () => (
    <div className="flex flex-col h-full bg-card/50 backdrop-blur-xl border-r border-border">
      <div className="p-6">
        <h1 className="text-3xl font-heading font-bold italic tracking-tighter text-primary neon-glow">
          PULSE
        </h1>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <div
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group cursor-pointer",
                location === item.href
                  ? "bg-primary text-primary-foreground font-bold shadow-[0_0_15px_-3px_var(--color-primary)]"
                  : "text-muted-foreground hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5", location === item.href && "animate-pulse")} />
              <span className="uppercase tracking-wider text-sm">{item.label}</span>
            </div>
          </Link>
        ))}
      </nav>
      <div className="p-6 text-xs text-muted-foreground">
        <p>© 2025 Pulse Fitness</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 fixed inset-y-0 left-0 z-50">
        <NavContent />
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-md border-b border-white/5 z-50 flex items-center justify-between px-4">
        <h1 className="text-2xl font-heading font-bold italic text-primary">PULSE</h1>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 border-r-white/10 w-64">
            <NavContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 pt-16 md:pt-0 p-4 md:p-8 overflow-x-hidden">
        <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
          {children}
        </div>
      </main>
      
      {/* Mobile Bottom Nav (Optional alternative to burger menu, let's stick to sidebar for now to keep it clean) */}
    </div>
  );
}

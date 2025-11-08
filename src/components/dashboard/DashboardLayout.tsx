import { Button } from "@/components/ui/button";
import { Shield, LogOut, Menu } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
  role: string;
}

export function DashboardLayout({ children, title, role }: DashboardLayoutProps) {
  const { signOut, profile } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getRoleBadgeColor = (role: string) => {
    const colors: Record<string, string> = {
      IO: "bg-blue-100 text-blue-800",
      CLO: "bg-green-100 text-green-800",
      SDPO: "bg-purple-100 text-purple-800",
      SP: "bg-red-100 text-red-800",
      PP: "bg-yellow-100 text-yellow-800",
      Admin: "bg-orange-100 text-orange-800",
      Judge: "bg-indigo-100 text-indigo-800",
    };
    return colors[role] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild className="md:hidden">
                  <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <div className="flex flex-col gap-4 mt-8">
                    <div>
                      <p className="text-sm text-muted-foreground">Role</p>
                      <p className="font-medium">{role}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Service ID</p>
                      <p className="font-medium">{profile?.service_id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">District</p>
                      <p className="font-medium">{profile?.district}</p>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
              
              <div className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-primary" />
                <div>
                  <h1 className="text-lg md:text-xl font-bold">{title}</h1>
                  <p className="text-xs text-muted-foreground hidden md:block">
                    {profile?.full_name} • {profile?.service_id}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <span className={`hidden md:inline-flex px-3 py-1 text-sm font-medium rounded-full ${getRoleBadgeColor(role)}`}>
                {role}
              </span>
              <Button variant="outline" size="sm" onClick={signOut}>
                <LogOut className="h-4 w-4 mr-2" />
                <span className="hidden md:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}

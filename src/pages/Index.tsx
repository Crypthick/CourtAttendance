import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Lock, FileText, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";

const Index = () => {
  const navigate = useNavigate();
  const { user, isActive, hasRole, loading } = useAuth();

  useEffect(() => {
    if (!loading && user && isActive) {
      if (hasRole("IO")) navigate("/io-dashboard");
      else if (hasRole("CLO")) navigate("/clo-dashboard");
      else if (hasRole("SDPO")) navigate("/sdpo-dashboard");
      else if (hasRole("SP")) navigate("/sp-dashboard");
      else if (hasRole("PP")) navigate("/pp-dashboard");
      else if (hasRole("Admin")) navigate("/admin-panel");
      else if (hasRole("Judge")) navigate("/judge-dashboard");
    }
  }, [user, isActive, hasRole, loading, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <h1 className="text-xl font-bold text-foreground">Authority Portal</h1>
          </div>
          <Button onClick={() => navigate("/login")}>
            Login
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-full mb-6">
            <Shield className="w-10 h-10 text-primary-foreground" />
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Secure Authority Management Portal
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A unified digital platform for law enforcement officials and judicial authorities
            to manage cases, documents, and workflows with transparency and security.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
          <Card>
            <CardHeader>
              <Lock className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Secure Access</CardTitle>
              <CardDescription>
                Role-based authentication with multi-level approval system
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <FileText className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Digital Case Locker</CardTitle>
              <CardDescription>
                Encrypted storage for case documents and evidence files
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Scale className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Judge Dashboard</CardTitle>
              <CardDescription>
                Real-time case progress tracking and decision support
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Multi-Role Support</CardTitle>
              <CardDescription>
                IO, CLO, SDPO, SP, PP, Admin, and Judge access levels
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div className="text-center">
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle>Get Started</CardTitle>
              <CardDescription>
                Access the portal or request registration as a new authority
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                className="w-full"
                size="lg"
                onClick={() => navigate("/login")}
              >
                Login to Portal
              </Button>
              <Button
                variant="outline"
                className="w-full"
                size="lg"
                onClick={() => navigate("/register")}
              >
                Request New Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="border-t border-border mt-16 py-6 bg-card/30">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 Authority Management Portal. All rights reserved.</p>
          <p className="mt-2">Secure • Transparent • Efficient</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

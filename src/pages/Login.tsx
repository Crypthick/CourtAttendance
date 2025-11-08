import { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { signIn, user, isActive, isPending, hasRole } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    const errorParam = searchParams.get("error");
    if (errorParam === "pending") {
      setError("Your account is awaiting approval.");
    } else if (errorParam === "inactive") {
      setError("Your account has been suspended.");
    } else if (errorParam === "unauthorized") {
      setError("You don't have permission to access this area.");
    }
  }, [searchParams]);

  useEffect(() => {
    if (user && isActive) {
      redirectToDashboard();
    }
  }, [user, isActive]);

  const redirectToDashboard = () => {
    if (hasRole("IO")) navigate("/io-dashboard");
    else if (hasRole("CLO")) navigate("/clo-dashboard");
    else if (hasRole("SDPO")) navigate("/sdpo-dashboard");
    else if (hasRole("SP")) navigate("/sp-dashboard");
    else if (hasRole("PP")) navigate("/pp-dashboard");
    else if (hasRole("Admin")) navigate("/admin-panel");
    else if (hasRole("Judge")) navigate("/judge-dashboard");
    else navigate("/");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { error } = await signIn(identifier, password);

      if (error) {
        setError("Incorrect ID or Password.");
      } else {
        toast({
          title: "Login successful",
          description: "Redirecting to your dashboard...",
        });
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Authority Portal"
      subtitle="Secure access for verified officials"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-2">
          <Label htmlFor="identifier">Service ID or Email</Label>
          <Input
            id="identifier"
            type="text"
            placeholder="Enter your official ID or email"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </Button>

        <div className="space-y-2 text-center text-sm">
          <Link
            to="/forgot-password"
            className="text-primary hover:underline block"
          >
            Forgot Password?
          </Link>
          <Link to="/register" className="text-primary hover:underline block">
            New User? Request Access
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}

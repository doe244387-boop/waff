import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { UserCircle, KeyRound, ArrowRight, Check, Landmark } from "lucide-react";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp";

export default function Login() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [step, setStep] = useState<"credentials" | "2fa">("credentials");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("2fa");
    }, 300);
  };

  const onVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const isSixDigits = /^\d{6}$/.test(otp);
    if (!isSixDigits) return;
    setLoading(true);
    signIn({ name: email, isAdmin: email.toLowerCase().includes("admin") });
    setIsExiting(true);
    setTimeout(() => {
      navigate("/dashboard");
    }, 420);
  };

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950"
      initial={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
      animate={
        isExiting
          ? { opacity: 0, scale: 0.98, y: -10, filter: "blur(2px)" }
          : { opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }
      }
      transition={{ duration: 0.38, ease: "easeInOut" }}
    >
      <div className="w-full max-w-lg">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 text-slate-900 dark:text-white">
            <Landmark className="h-9 w-9 text-indigo-600 dark:text-indigo-300" />
            <span className="text-3xl font-bold tracking-tight">Bank WAF</span>
          </div>
          <p className="mt-2 text-slate-600 dark:text-slate-300 text-sm">
            Enterprise-grade web application firewall
          </p>
        </div>

        <Card className="backdrop-blur supports-[backdrop-filter]:bg-white/90 dark:supports-[backdrop-filter]:bg-slate-900/60 shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl md:text-3xl">
              {step === "credentials" ? "Sign in" : "Two-Factor Authentication"}
            </CardTitle>
            <CardDescription>
              {step === "credentials"
                ? "Access your security dashboard"
                : "Enter the 6-digit code from your authenticator app"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {step === "credentials" ? (
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="userId">User ID</Label>
                  <div className="relative">
                    <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 h-6 w-6 text-blue-600 dark:text-blue-400" />
                    <Input
                      id="userId"
                      type="text"
                      placeholder="User ID"
                      className="pl-10 h-12 text-base"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 
             text-slate-800 dark:text-slate-300 antialiased [text-rendering:geometricPrecision] [font-smooth:auto]" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      className="pl-10 h-12 text-base"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />

                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="remember"
                      checked={remember}
                      onCheckedChange={(v) => setRemember(Boolean(v))}
                    />
                    <Label
                      htmlFor="remember"
                      className="text-sm text-muted-foreground"
                    >
                      Remember me
                    </Label>
                  </div>
                  <a
                    className="text-sm text-indigo-600 hover:underline"
                    href="#"
                  >
                    Forgot password?
                  </a>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={loading}
                >
                  Continue
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>

                <Separator />
                <div className="text-xs text-muted-foreground text-center">
                  By signing in you agree to the Acceptable Use and Security
                  Policies.
                </div>
              </form>
            ) : (
              <form onSubmit={onVerify} className="space-y-4">
                <div>
                  <Label htmlFor="otp" className="block text-center">Enter 6-digit code</Label>
                  <div className="mt-2 flex justify-center">
                    <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                      <InputOTPGroup>
                        <InputOTPSlot index={0} className="h-14 w-14 text-xl" />
                        <InputOTPSlot index={1} className="h-14 w-14 text-xl" />
                        <InputOTPSlot index={2} className="h-14 w-14 text-xl" />
                      </InputOTPGroup>
                      <InputOTPGroup>
                        <InputOTPSlot index={3} className="h-14 w-14 text-xl" />
                        <InputOTPSlot index={4} className="h-14 w-14 text-xl" />
                        <InputOTPSlot index={5} className="h-14 w-14 text-xl" />
                      </InputOTPGroup>
                    </InputOTP>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground text-center">
                    Use your authenticator app. Problems? Contact your admin.
                  </p>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={loading || otp.length !== 6}
                >
                  Verify
                  <Check className="h-4 w-4 ml-2" />
                </Button>

                <button
                  type="button"
                  className="mx-auto block text-xs text-indigo-600 hover:underline"
                  onClick={() => setOtp("")}
                >
                  Resend or use backup code
                </button>

                <button
                  type="button"
                  className="mx-auto block text-xs text-muted-foreground hover:underline"
                  onClick={() => {
                    setStep("credentials");
                    setOtp("");
                  }}
                >
                  Back to sign in
                </button>
              </form>
            )}
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <p className="text-slate-500 dark:text-slate-300 text-xs">
            © {new Date().getFullYear()} Bank WAF. All rights reserved.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

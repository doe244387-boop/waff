import { motion } from "framer-motion";
import { Landmark } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import RegisterUsersForm from "@/components/RegisterUsersForm";

export default function RegisterUsersApiDemo() {
  return (
    <motion.div
      className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950"
      initial={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
      animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <div className="w-full max-w-3xl">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 text-slate-900 dark:text-white">
            <Landmark className="h-9 w-9 text-indigo-600 dark:text-indigo-300" />
            <span className="text-3xl font-bold tracking-tight">Bank WAF</span>
          </div>
          <p className="mt-2 text-slate-600 dark:text-slate-300 text-sm">
            Register users via backend API
          </p>
        </div>

        <Card className="backdrop-blur supports-[backdrop-filter]:bg-white/90 dark:supports-[backdrop-filter]:bg-slate-900/60 shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl md:text-3xl">
              Register Users (API)
            </CardTitle>
            <CardDescription>
              Submits a JSON array of users to your endpoint
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RegisterUsersForm />
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}

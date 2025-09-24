import { motion } from "framer-motion";
import Dashboard from "@/components/Dashboard";

export default function DashboardPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.38, ease: "easeOut" }}>
      <Dashboard />
    </motion.div>
  );
}

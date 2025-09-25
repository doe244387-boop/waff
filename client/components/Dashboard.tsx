import { useState, lazy, Suspense } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
} from "@/components/ui/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
const SettingsPage = lazy(() => import("./SettingsPage"));
const BotManagement = lazy(() => import("./BotManagement"));
const PolicyManagement = lazy(() => import("./PolicyManagement"));
const IntegrationManagement = lazy(() => import("./IntegrationManagement"));
const LiveMonitor = lazy(() => import("./LiveMonitor"));
const RiskAndLogs = lazy(() => import("./RiskAndLogs"));
import { ThemeToggle } from "./ThemeToggle";
import RegisterUsersForm from "@/components/RegisterUsersForm";
import UserList from "@/components/UserList";
import CurrentTime from "./CurrentTime";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import {
  Shield,
  Activity,
  AlertTriangle,
  Globe,
  Link,
  FileText,
  Eye,
  Settings,
  TrendingUp,
  Clock,
  Bot,
  Bell,
  Server,
  Users,
  LogOut,
  Home,
  Wifi,
  ArrowUp,
  ArrowDown,
  Minus,
  BarChart3,
  Download,
  ChevronDown,
  Command,
  Bug,
  Map,
  Filter,
  RefreshCw,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { UserAvatar } from "./UserAvatar";

// Mock data for demonstration
const trafficData = [
  { time: "00:00", allowed: 1250, blocked: 45, alerted: 12 },
  { time: "01:00", allowed: 980, blocked: 32, alerted: 8 },
  { time: "02:00", allowed: 1100, blocked: 28, alerted: 5 },
  { time: "03:00", allowed: 1450, blocked: 67, alerted: 15 },
  { time: "04:00", allowed: 1320, blocked: 89, alerted: 23 },
  { time: "05:00", allowed: 1680, blocked: 124, alerted: 34 },
];

type AttackTypeSummary = {
  type: string;
  count: number;
  severity: string;
  blocked: number;
  alerted: number;
};

const attackTypes: AttackTypeSummary[] = [
  {
    type: "SQL Injection",
    count: 234,
    severity: "Critical",
    blocked: 189,
    alerted: 45,
  },
  { type: "XSS", count: 156, severity: "High", blocked: 142, alerted: 14 },
  { type: "CSRF", count: 89, severity: "Medium", blocked: 78, alerted: 11 },
  {
    type: "Path Traversal",
    count: 67,
    severity: "High",
    blocked: 60,
    alerted: 7,
  },
  {
    type: "Command Injection",
    count: 34,
    severity: "Critical",
    blocked: 32,
    alerted: 2,
  },
];

const topAttackSources = [
  { ip: "192.168.1.100", country: "Russia", attacks: 234, risk: "High" },
  { ip: "10.0.0.45", country: "China", attacks: 189, risk: "Critical" },
  { ip: "172.16.0.23", country: "Ukraine", attacks: 156, risk: "Medium" },
  { ip: "203.0.113.0", country: "Brazil", attacks: 134, risk: "High" },
  { ip: "198.51.100.0", country: "Iran", attacks: 98, risk: "Medium" },
];

const attackedUrls = [
  { url: "/admin/login", attacks: 145, blocked: 134, alerted: 11 },
  { url: "/api/users", attacks: 89, blocked: 78, alerted: 11 },
  { url: "/wp-admin", attacks: 67, blocked: 65, alerted: 2 },
  { url: "/config.php", attacks: 45, blocked: 43, alerted: 2 },
  { url: "/database", attacks: 34, blocked: 30, alerted: 4 },
];

const requestsLog = [
  {
    timestamp: "2025-01-14 14:01:10",
    sourceIp: "203.0.113.34",
    method: "GET",
    endpoint: "/api/orders",
    status: 200,
  },
  {
    timestamp: "2025-01-14 14:01:06",
    sourceIp: "198.51.100.7",
    method: "POST",
    endpoint: "/api/login",
    status: 200,
  },
  {
    timestamp: "2025-01-14 14:00:59",
    sourceIp: "192.0.2.9",
    method: "GET",
    endpoint: "/dashboard",
    status: 200,
  },
  {
    timestamp: "2025-01-14 13:59:40",
    sourceIp: "203.0.113.41",
    method: "PUT",
    endpoint: "/api/users/42",
    status: 204,
  },
  {
    timestamp: "2025-01-14 13:58:17",
    sourceIp: "198.51.100.77",
    method: "DELETE",
    endpoint: "/api/cart/3",
    status: 204,
  },
];

const blockedThreatsLog = [
  {
    timestamp: "2025-01-14 14:02:12",
    sourceIp: "192.168.1.100",
    attackType: "SQL Injection",
    endpoint: "/admin/login",
    rule: "SQL_INJECTION",
  },
  {
    timestamp: "2025-01-14 14:01:45",
    sourceIp: "10.0.0.45",
    attackType: "XSS",
    endpoint: "/search",
    rule: "XSS_DETECTED",
  },
  {
    timestamp: "2025-01-14 14:00:18",
    sourceIp: "172.16.0.23",
    attackType: "Path Traversal",
    endpoint: "/config",
    rule: "PATH_TRAVERSAL",
  },
];

const alertsLog = [
  {
    timestamp: "2025-01-14 14:03:01",
    alertType: "Anomaly",
    severity: "Medium",
    description: "Unusual traffic spike",
    resolution: "Investigating",
  },
  {
    timestamp: "2025-01-14 14:01:32",
    alertType: "Bot Activity",
    severity: "High",
    description: "Scraping pattern detected",
    resolution: "Mitigated",
  },
  {
    timestamp: "2025-01-14 13:59:21",
    alertType: "Policy",
    severity: "Low",
    description: "Rate limit threshold",
    resolution: "Auto-resolved",
  },
];

const wafRules = [
  {
    id: "RULE_001",
    name: "SQL Injection Detection",
    triggered: 234,
    category: "Injection",
  },
  {
    id: "RULE_002",
    name: "XSS Prevention",
    triggered: 156,
    category: "Scripts",
  },
  { id: "RULE_003", name: "CSRF Protection", triggered: 89, category: "CSRF" },
  {
    id: "RULE_004",
    name: "Path Traversal Block",
    triggered: 67,
    category: "Path",
  },
  {
    id: "RULE_005",
    name: "Command Injection",
    triggered: 34,
    category: "Injection",
  },
];

const realTimeEvents = [
  {
    time: "14:32:45",
    type: "Block",
    source: "192.168.1.100",
    target: "/admin",
    rule: "SQL_INJECTION",
  },
  {
    time: "14:32:43",
    type: "Alert",
    source: "10.0.0.45",
    target: "/api/users",
    rule: "XSS_DETECTED",
  },
  {
    time: "14:32:41",
    type: "Block",
    source: "172.16.0.23",
    target: "/login",
    rule: "BRUTE_FORCE",
  },
  {
    time: "14:32:38",
    type: "Allow",
    source: "203.0.113.0",
    target: "/home",
    rule: "WHITELIST",
  },
  {
    time: "14:32:35",
    type: "Block",
    source: "198.51.100.0",
    target: "/config",
    rule: "PATH_TRAVERSAL",
  },
];

// Historical trend data for charts
const historicalData7Days = [
  {
    date: "Jan 8",
    totalRequests: 145000,
    attacks: 1240,
    blocked: 1180,
    alerted: 60,
    threatLevel: 3.2,
  },
  {
    date: "Jan 9",
    totalRequests: 156000,
    attacks: 1580,
    blocked: 1520,
    alerted: 60,
    threatLevel: 4.1,
  },
  {
    date: "Jan 10",
    totalRequests: 138000,
    attacks: 980,
    blocked: 920,
    alerted: 60,
    threatLevel: 2.8,
  },
  {
    date: "Jan 11",
    totalRequests: 162000,
    attacks: 1890,
    blocked: 1780,
    alerted: 110,
    threatLevel: 5.2,
  },
  {
    date: "Jan 12",
    totalRequests: 148000,
    attacks: 1340,
    blocked: 1280,
    alerted: 60,
    threatLevel: 3.8,
  },
  {
    date: "Jan 13",
    totalRequests: 171000,
    attacks: 2150,
    blocked: 2010,
    alerted: 140,
    threatLevel: 6.1,
  },
  {
    date: "Jan 14",
    totalRequests: 159000,
    attacks: 1760,
    blocked: 1650,
    alerted: 110,
    threatLevel: 4.9,
  },
];

const historicalData30Days = [
  {
    date: "Dec 15",
    totalRequests: 4200000,
    attacks: 35600,
    blocked: 33200,
    alerted: 2400,
  },
  {
    date: "Dec 22",
    totalRequests: 3890000,
    attacks: 29800,
    blocked: 28100,
    alerted: 1700,
  },
  {
    date: "Dec 29",
    totalRequests: 4560000,
    attacks: 42300,
    blocked: 39800,
    alerted: 2500,
  },
  {
    date: "Jan 5",
    totalRequests: 4780000,
    attacks: 48900,
    blocked: 46200,
    alerted: 2700,
  },
  {
    date: "Jan 12",
    totalRequests: 4320000,
    attacks: 38700,
    blocked: 36400,
    alerted: 2300,
  },
];

const attackTrendData = [
  {
    date: "Jan 8",
    sqlInjection: 340,
    xss: 280,
    csrf: 120,
    pathTraversal: 80,
    botAttacks: 420,
  },
  {
    date: "Jan 9",
    sqlInjection: 420,
    xss: 350,
    csrf: 180,
    pathTraversal: 110,
    botAttacks: 520,
  },
  {
    date: "Jan 10",
    sqlInjection: 280,
    xss: 220,
    csrf: 90,
    pathTraversal: 70,
    botAttacks: 320,
  },
  {
    date: "Jan 11",
    sqlInjection: 510,
    xss: 480,
    csrf: 240,
    pathTraversal: 160,
    botAttacks: 500,
  },
  {
    date: "Jan 12",
    sqlInjection: 380,
    xss: 320,
    csrf: 150,
    pathTraversal: 90,
    botAttacks: 400,
  },
  {
    date: "Jan 13",
    sqlInjection: 650,
    xss: 580,
    csrf: 290,
    pathTraversal: 180,
    botAttacks: 450,
  },
  {
    date: "Jan 14",
    sqlInjection: 480,
    xss: 420,
    csrf: 210,
    pathTraversal: 130,
    botAttacks: 520,
  },
];

// Chart configurations
const trafficChartConfig = {
  totalRequests: {
    label: "Total Requests",
    color: "hsl(var(--waf-info))",
  },
  attacks: {
    label: "Total Attacks",
    color: "hsl(var(--waf-danger))",
  },
  blocked: {
    label: "Blocked",
    color: "hsl(var(--waf-critical))",
  },
  alerted: {
    label: "Alerted",
    color: "hsl(var(--waf-warning))",
  },
};

const attackTrendConfig = {
  sqlInjection: {
    label: "SQL Injection",
    color: "hsl(var(--waf-danger))",
  },
  xss: {
    label: "XSS",
    color: "hsl(var(--waf-high))",
  },
  csrf: {
    label: "CSRF",
    color: "hsl(var(--waf-warning))",
  },
  pathTraversal: {
    label: "Path Traversal",
    color: "hsl(var(--waf-low))",
  },
  botAttacks: {
    label: "Bot Attacks",
    color: "hsl(var(--waf-info))",
  },
};

const attackTypeTrendMap: Record<string, keyof (typeof attackTrendData)[number]> = {
  "SQL Injection": "sqlInjection",
  "XSS": "xss",
  "CSRF": "csrf",
  "Path Traversal": "pathTraversal",
  "Command Injection": "sqlInjection",
};

const samplePayloadsByType: Record<string, string[]> = {
  "SQL Injection": [
    "' OR '1'='1' --",
    "UNION SELECT username, password FROM users",
    "admin'/*",
  ],
  XSS: [
    "<script>alert('xss')</script>",
    "\" onmouseover=alert(1) x=\"",
    "<img src=x onerror=alert('XSS') />",
  ],
  CSRF: [
    "<form action='/transfer' method='POST'><input name='amount' value='1000'></form>",
    "<img src='https://bank.example/transfer?to=attacker&amt=1000'>",
  ],
  "Path Traversal": [
    "../../../../etc/passwd",
    "..%2F..%2F..%2F..%2Fwindows/win.ini",
  ],
  "Command Injection": [
    "; rm -rf /",
    "| cat /etc/passwd",
  ],
};

// Navigation menu items
const menuItems = [
  {
    title: "Overview",
    icon: Home,
    id: "overview",
  },
  {
    title: "Security",
    items: [
      { title: "Attack Analysis", icon: AlertTriangle, id: "attacks" },
      { title: "Live Monitor", icon: Eye, id: "monitoring" },
      { title: "Risk & Logs", icon: FileText, id: "logs" },
    ],
  },
  {
    title: "Configuration",
    items: [
      { title: "Policies", icon: Settings, id: "policies" },
      { title: "Bot Management", icon: Bot, id: "bots" },
      { title: "Control Setup", icon: Settings, id: "control-setup" },
    ],
  },
  {
    title: "Analytics",
    items: [{ title: "Integration", icon: Wifi, id: "integration" }],
  },
  {
    title: "Settings",
    icon: Settings,
    id: "settings",
  },
];

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("overview");
  const [selectedTimeframe, setSelectedTimeframe] = useState("7d");
  const navigate = useNavigate();
  const { signOut, user } = useAuth();
  const [userModalOpen, setUserModalOpen] = useState(false);

  const protectionRate = 99.7;
  const protectionColor = protectionRate >= 95 ? "bg-green-500" : protectionRate >= 80 ? "bg-yellow-500" : "bg-red-500";

  const [openRequests, setOpenRequests] = useState(false);
  const [openBlocked, setOpenBlocked] = useState(false);
  const [openAlerts, setOpenAlerts] = useState(false);
  const [openProtection, setOpenProtection] = useState(false);

  const [reqPage, setReqPage] = useState(1);
  const [reqSearch, setReqSearch] = useState("");
  const [blkPage, setBlkPage] = useState(1);
  const [blkSearch, setBlkSearch] = useState("");
  const [alrtPage, setAlrtPage] = useState(1);
  const [alrtSearch, setAlrtSearch] = useState("");

  const [attackSearch, setAttackSearch] = useState("");
  const [attackPage, setAttackPage] = useState(1);
  const [attackModalOpen, setAttackModalOpen] = useState(false);
  const [selectedAttack, setSelectedAttack] = useState<AttackTypeSummary | null>(null);

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "critical":
        return "bg-red-500";
      case "high":
        return "bg-orange-500";
      case "medium":
        return "bg-yellow-500";
      case "low":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  const getEventTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "block":
        return "text-red-600 bg-red-50";
      case "alert":
        return "text-yellow-600 bg-yellow-50";
      case "allow":
        return "text-green-600 bg-green-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return (
          <div className="space-y-6">
            {/* Historical Data and Trends */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-black dark:text-white">
                    Historical Data & Trends
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Analyze traffic patterns and security trends over time to
                    identify recurring threats
                  </p>
                </div>
                <Select
                  value={selectedTimeframe}
                  onValueChange={setSelectedTimeframe}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7d">Last 7 Days</SelectItem>
                    <SelectItem value="30d">Last 30 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Overview KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Total Requests */}
                <Dialog open={openRequests} onOpenChange={setOpenRequests}>
                  <DialogTrigger asChild>
                    <Card className="cursor-pointer bg-[#d1d5db59] dark:bg-slate-900/50 border-white/20 dark:border-white/10 backdrop-blur-md shadow-lg hover:shadow-xl transition">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                          Total Requests
                        </CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">1,847,293</div>
                        <p className="text-xs text-muted-foreground">
                          <ArrowUp className="inline h-3 w-3 text-green-500" />
                          +12% from last hour
                        </p>
                      </CardContent>
                    </Card>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl">
                    <DialogHeader>
                      <DialogTitle>Total Requests</DialogTitle>
                      <DialogDescription>
                        All HTTP requests observed. Use search to filter.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Input
                          placeholder="Search (IP, method, endpoint, status)"
                          value={reqSearch}
                          onChange={(e) => {
                            setReqSearch(e.target.value);
                            setReqPage(1);
                          }}
                          className="w-96"
                        />
                      </div>
                      {(() => {
                        const pageSize = 10;
                        const filtered = requestsLog.filter((r) => {
                          const q = reqSearch.toLowerCase();
                          return (
                            r.timestamp.toLowerCase().includes(q) ||
                            r.sourceIp.toLowerCase().includes(q) ||
                            r.method.toLowerCase().includes(q) ||
                            r.endpoint.toLowerCase().includes(q) ||
                            String(r.status).includes(q)
                          );
                        });
                        const totalPages = Math.max(
                          1,
                          Math.ceil(filtered.length / pageSize),
                        );
                        const page = Math.min(reqPage, totalPages);
                        const start = (page - 1) * pageSize;
                        const rows = filtered.slice(start, start + pageSize);
                        return (
                          <>
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Timestamp</TableHead>
                                  <TableHead>Source IP</TableHead>
                                  <TableHead>Method</TableHead>
                                  <TableHead>Endpoint</TableHead>
                                  <TableHead className="text-right">
                                    Status
                                  </TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {rows.map((r, i) => (
                                  <TableRow key={i}>
                                    <TableCell>{r.timestamp}</TableCell>
                                    <TableCell>{r.sourceIp}</TableCell>
                                    <TableCell>{r.method}</TableCell>
                                    <TableCell className="font-mono text-xs">
                                      {r.endpoint}
                                    </TableCell>
                                    <TableCell className="text-right">
                                      {r.status}
                                    </TableCell>
                                  </TableRow>
                                ))}
                                {rows.length === 0 && (
                                  <TableRow>
                                    <TableCell
                                      colSpan={5}
                                      className="text-center text-muted-foreground"
                                    >
                                      No results
                                    </TableCell>
                                  </TableRow>
                                )}
                              </TableBody>
                            </Table>
                            <Pagination className="mt-2">
                              <PaginationContent>
                                <PaginationItem>
                                  <PaginationPrevious
                                    href="#"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setReqPage(Math.max(1, page - 1));
                                    }}
                                  />
                                </PaginationItem>
                                <div className="px-4 text-sm text-muted-foreground self-center">
                                  Page {page} of {totalPages}
                                </div>
                                <PaginationItem>
                                  <PaginationNext
                                    href="#"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setReqPage(
                                        Math.min(totalPages, page + 1),
                                      );
                                    }}
                                  />
                                </PaginationItem>
                              </PaginationContent>
                            </Pagination>
                          </>
                        );
                      })()}
                    </div>
                  </DialogContent>
                </Dialog>

                {/* Blocked Attacks */}
                <Dialog open={openBlocked} onOpenChange={setOpenBlocked}>
                  <DialogTrigger asChild>
                    <Card className="cursor-pointer bg-[#d1d5db59] dark:bg-slate-900/50 border-white/20 dark:border-white/10 backdrop-blur-md shadow-lg hover:shadow-xl transition">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                          Blocked Attacks
                        </CardTitle>
                        <Shield className="h-4 w-4 text-red-500" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-red-600">
                          8,947
                        </div>
                        <p className="text-xs text-muted-foreground">
                          <ArrowDown className="inline h-3 w-3 text-green-500" />
                          -3% from last hour
                        </p>
                      </CardContent>
                    </Card>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl">
                    <DialogHeader>
                      <DialogTitle>Blocked Attacks</DialogTitle>
                      <DialogDescription>
                        Threats blocked by WAF. Filter by IP, type, endpoint, or
                        rule.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Input
                        placeholder="Search (IP, attack type, endpoint, rule)"
                        value={blkSearch}
                        onChange={(e) => {
                          setBlkSearch(e.target.value);
                          setBlkPage(1);
                        }}
                        className="w-96"
                      />
                      {(() => {
                        const pageSize = 10;
                        const q = blkSearch.toLowerCase();
                        const filtered = blockedThreatsLog.filter(
                          (r) =>
                            r.timestamp.toLowerCase().includes(q) ||
                            r.sourceIp.toLowerCase().includes(q) ||
                            r.attackType.toLowerCase().includes(q) ||
                            r.endpoint.toLowerCase().includes(q) ||
                            r.rule.toLowerCase().includes(q),
                        );
                        const totalPages = Math.max(
                          1,
                          Math.ceil(filtered.length / pageSize),
                        );
                        const page = Math.min(blkPage, totalPages);
                        const start = (page - 1) * pageSize;
                        const rows = filtered.slice(start, start + pageSize);
                        return (
                          <>
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Timestamp</TableHead>
                                  <TableHead>Source IP</TableHead>
                                  <TableHead>Attack Type</TableHead>
                                  <TableHead>Endpoint</TableHead>
                                  <TableHead>Rule</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {rows.map((r, i) => (
                                  <TableRow key={i}>
                                    <TableCell>{r.timestamp}</TableCell>
                                    <TableCell>{r.sourceIp}</TableCell>
                                    <TableCell>{r.attackType}</TableCell>
                                    <TableCell className="font-mono text-xs">
                                      {r.endpoint}
                                    </TableCell>
                                    <TableCell>{r.rule}</TableCell>
                                  </TableRow>
                                ))}
                                {rows.length === 0 && (
                                  <TableRow>
                                    <TableCell
                                      colSpan={5}
                                      className="text-center text-muted-foreground"
                                    >
                                      No results
                                    </TableCell>
                                  </TableRow>
                                )}
                              </TableBody>
                            </Table>
                            <Pagination className="mt-2">
                              <PaginationContent>
                                <PaginationItem>
                                  <PaginationPrevious
                                    href="#"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setBlkPage(Math.max(1, page - 1));
                                    }}
                                  />
                                </PaginationItem>
                                <div className="px-4 text-sm text-muted-foreground self-center">
                                  Page {page} of {totalPages}
                                </div>
                                <PaginationItem>
                                  <PaginationNext
                                    href="#"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setBlkPage(
                                        Math.min(totalPages, page + 1),
                                      );
                                    }}
                                  />
                                </PaginationItem>
                              </PaginationContent>
                            </Pagination>
                          </>
                        );
                      })()}
                    </div>
                  </DialogContent>
                </Dialog>

                {/* Alerts Generated */}
                <Dialog open={openAlerts} onOpenChange={setOpenAlerts}>
                  <DialogTrigger asChild>
                    <Card className="cursor-pointer bg-[#d1d5db59] dark:bg-slate-900/50 border-white/20 dark:border-white/10 backdrop-blur-md shadow-lg hover:shadow-xl transition">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                          Alerts Generated
                        </CardTitle>
                        <AlertTriangle className="h-4 w-4 text-yellow-500" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-yellow-600">
                          1,247
                        </div>
                        <p className="text-xs text-muted-foreground">
                          <Minus className="inline h-3 w-3 text-gray-500" />
                          No change
                        </p>
                      </CardContent>
                    </Card>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl">
                    <DialogHeader>
                      <DialogTitle>Alerts Generated</DialogTitle>
                      <DialogDescription>
                        Security alerts and notifications. Filter by type,
                        severity, or status.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Input
                        placeholder="Search (type, severity, description, status)"
                        value={alrtSearch}
                        onChange={(e) => {
                          setAlrtSearch(e.target.value);
                          setAlrtPage(1);
                        }}
                        className="w-96"
                      />
                      {(() => {
                        const pageSize = 10;
                        const q = alrtSearch.toLowerCase();
                        const filtered = alertsLog.filter(
                          (r) =>
                            r.timestamp.toLowerCase().includes(q) ||
                            r.alertType.toLowerCase().includes(q) ||
                            r.severity.toLowerCase().includes(q) ||
                            r.description.toLowerCase().includes(q) ||
                            r.resolution.toLowerCase().includes(q),
                        );
                        const totalPages = Math.max(
                          1,
                          Math.ceil(filtered.length / pageSize),
                        );
                        const page = Math.min(alrtPage, totalPages);
                        const start = (page - 1) * pageSize;
                        const rows = filtered.slice(start, start + pageSize);
                        return (
                          <>
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Timestamp</TableHead>
                                  <TableHead>Alert Type</TableHead>
                                  <TableHead>Severity</TableHead>
                                  <TableHead>Description</TableHead>
                                  <TableHead>Status</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {rows.map((r, i) => (
                                  <TableRow key={i}>
                                    <TableCell>{r.timestamp}</TableCell>
                                    <TableCell>{r.alertType}</TableCell>
                                    <TableCell>{r.severity}</TableCell>
                                    <TableCell className="text-xs">
                                      {r.description}
                                    </TableCell>
                                    <TableCell>{r.resolution}</TableCell>
                                  </TableRow>
                                ))}
                                {rows.length === 0 && (
                                  <TableRow>
                                    <TableCell
                                      colSpan={5}
                                      className="text-center text-muted-foreground"
                                    >
                                      No results
                                    </TableCell>
                                  </TableRow>
                                )}
                              </TableBody>
                            </Table>
                            <Pagination className="mt-2">
                              <PaginationContent>
                                <PaginationItem>
                                  <PaginationPrevious
                                    href="#"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setAlrtPage(Math.max(1, page - 1));
                                    }}
                                  />
                                </PaginationItem>
                                <div className="px-4 text-sm text-muted-foreground self-center">
                                  Page {page} of {totalPages}
                                </div>
                                <PaginationItem>
                                  <PaginationNext
                                    href="#"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setAlrtPage(
                                        Math.min(totalPages, page + 1),
                                      );
                                    }}
                                  />
                                </PaginationItem>
                              </PaginationContent>
                            </Pagination>
                          </>
                        );
                      })()}
                    </div>
                  </DialogContent>
                </Dialog>

                {/* Protection Rate */}
                <Dialog open={openProtection} onOpenChange={setOpenProtection}>
                  <DialogTrigger asChild>
                    <Card className="cursor-pointer bg-[#d1d5db59] dark:bg-slate-900/50 border-white/20 dark:border-white/10 backdrop-blur-md shadow-lg hover:shadow-xl transition">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                          Protection Rate
                        </CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-500" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-green-600">{protectionRate}%</div>
                        <Progress value={protectionRate} indicatorClassName={protectionColor} className="mt-2" />
                      </CardContent>
                    </Card>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Protection Rate</DialogTitle>
                      <DialogDescription>
                        Breakdown of protected vs unprotected traffic and
                        categories.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Protected Traffic</span>
                          <span className="font-medium">{protectionRate}%</span>
                        </div>
                        <Progress value={protectionRate} indicatorClassName={protectionColor} className="mt-2" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Unprotected Traffic</span>
                          <span className="font-medium">0.3%</span>
                        </div>
                        <Progress value={40.3} className="mt-2" />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="rounded border p-3">
                          <div className="text-sm font-medium mb-2">
                            Attack Categories Stopped
                          </div>
                          <ul className="space-y-1 text-sm">
                            <li>SQL Injection – 65%</li>
                            <li>XSS – 20%</li>
                            <li>Path Traversal – 10%</li>
                            <li>Other – 5%</li>
                          </ul>
                        </div>
                        <div className="rounded border p-3">
                          <div className="text-sm font-medium mb-2">
                            False Positives Detected
                          </div>
                          <ul className="space-y-1 text-sm">
                            <li>Week to date – 0.04%</li>
                            <li>Month to date – 0.06%</li>
                          </ul>
                        </div>
                        <div className="sm:col-span-2 rounded border p-3">
                          <div className="text-sm font-medium mb-2">
                            Per-endpoint Protection
                          </div>
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Endpoint</TableHead>
                                <TableHead className="text-right">
                                  Protection
                                </TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {[
                                { endpoint: "/api/login", pct: 99.9 },
                                { endpoint: "/api/orders", pct: 99.6 },
                                { endpoint: "/dashboard", pct: 99.8 },
                              ].map((r, i) => (
                                <TableRow key={i}>
                                  <TableCell className="font-mono text-xs">
                                    {r.endpoint}
                                  </TableCell>
                                  <TableCell className="text-right">
                                    <div className="inline-flex items-center gap-2">
                                      <span>{r.pct}%</span>
                                      <div className="w-24">
                                        <Progress value={20} />
                                      </div>
                                    </div>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Traffic Trend Chart */}
                <Card className="min-w-0 bg-[#d1d5db59] dark:bg-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-black dark:text-white">
                      <BarChart3 className="h-5 w-5" />
                      Traffic & Security Trends
                    </CardTitle>
                    <CardDescription>
                      Daily traffic volume and security events over{" "}
                      {selectedTimeframe === "7d"
                        ? "the last 7 days"
                        : "the last 30 days"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="overflow-hidden">
                    <ChartContainer
                      config={trafficChartConfig}
                      className="w-full !aspect-auto h-72 overflow-hidden"
                    >
                      <AreaChart
                        data={
                          selectedTimeframe === "7d"
                            ? historicalData7Days
                            : historicalData30Days
                        }
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Area
                          type="monotone"
                          dataKey="totalRequests"
                          stackId="1"
                          stroke="var(--color-totalRequests)"
                          fill="var(--color-totalRequests)"
                          fillOpacity={0.6}
                        />
                        <Area
                          type="monotone"
                          dataKey="attacks"
                          stackId="2"
                          stroke="var(--color-attacks)"
                          fill="var(--color-attacks)"
                          fillOpacity={0.8}
                        />
                        <Area
                          type="monotone"
                          dataKey="blocked"
                          stackId="3"
                          stroke="var(--color-blocked)"
                          fill="var(--color-blocked)"
                          fillOpacity={0.8}
                        />
                        <Area
                          type="monotone"
                          dataKey="alerted"
                          stackId="4"
                          stroke="var(--color-alerted)"
                          fill="var(--color-alerted)"
                          fillOpacity={0.8}
                        />
                      </AreaChart>
                    </ChartContainer>
                  </CardContent>
                </Card>

                {/* Attack Types Trend */}
                <Card className="min-w-0 bg-[#d1d5db59] dark:bg-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-black dark:text-white">
                      <AlertTriangle className="h-5 w-5" />
                      Attack Types Trend
                    </CardTitle>
                    <CardDescription>
                      Distribution of attack types over time
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer
                      config={attackTrendConfig}
                      className="h-64 w-full overflow-hidden"
                    >
                      <LineChart data={attackTrendData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Line
                          type="monotone"
                          dataKey="sqlInjection"
                          stroke="var(--color-sqlInjection)"
                          strokeWidth={2}
                        />
                        <Line
                          type="monotone"
                          dataKey="xss"
                          stroke="var(--color-xss)"
                          strokeWidth={2}
                        />
                        <Line
                          type="monotone"
                          dataKey="csrf"
                          stroke="var(--color-csrf)"
                          strokeWidth={2}
                        />
                        <Line
                          type="monotone"
                          dataKey="pathTraversal"
                          stroke="var(--color-pathTraversal)"
                          strokeWidth={2}
                        />
                        <Line
                          type="monotone"
                          dataKey="botAttacks"
                          stroke="var(--color-botAttacks)"
                          strokeWidth={2}
                        />
                      </LineChart>
                    </ChartContainer>
                  </CardContent>
                </Card>

                {/* Threat Level Indicator */}
                <Card className="min-w-0 bg-[#d1d5db59] dark:bg-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-black dark:text-white">
                      <TrendingUp className="h-5 w-5" />
                      Threat Level Trend
                    </CardTitle>
                    <CardDescription>
                      Overall threat level assessment based on attack patterns
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer
                      config={{
                        threatLevel: {
                          label: "Threat Level",
                          color: "#8b5cf6",
                        },
                      }}
                      className="h-48"
                    >
                      <LineChart
                        data={
                          selectedTimeframe === "7d"
                            ? historicalData7Days
                            : (() => {
                                const max = Math.max(
                                  ...historicalData30Days.map((d) => d.attacks),
                                );
                                return historicalData30Days.map((d) => ({
                                  ...d,
                                  threatLevel: Math.min(
                                    10,
                                    Math.max(0, (d.attacks / (max || 1)) * 10),
                                  ),
                                }));
                              })()
                        }
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis domain={[0, 10]} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line
                          type="monotone"
                          dataKey="threatLevel"
                          stroke="hsl(var(--waf-primary))"
                          strokeWidth={3}
                          dot={{
                            fill: "hsl(var(--waf-primary))",
                            strokeWidth: 2,
                            r: 6,
                          }}
                        />
                      </LineChart>
                    </ChartContainer>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Traffic Overview */}
              <Card className="col-span-1 lg:col-span-2 bg-[#d1d5db59] dark:bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black dark:text-white">
                    <BarChart3 className="h-5 w-5" />
                    Traffic Overview
                  </CardTitle>
                  <CardDescription>
                    HTTP requests over the last 6 hours
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {trafficData.map((data, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-muted rounded-lg"
                      >
                        <span className="font-medium text-sm">{data.time}</span>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 rounded-full bg-[hsl(var(--waf-success))]"></div>
                            <span className="text-sm">
                              Allowed: {data.allowed}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 rounded-full bg-[hsl(var(--waf-danger))]"></div>
                            <span className="text-sm">
                              Blocked: {data.blocked}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 rounded-full bg-[hsl(var(--waf-warning))]"></div>
                            <span className="text-sm">
                              Alerted: {data.alerted}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top Attack Sources */}
              <Card className="bg-[#d1d5db59] dark:bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black dark:text-white">
                    <Globe className="h-5 w-5" />
                    Top Attack Sources
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {topAttackSources.map((source, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-muted/50 hover:bg-muted/70 transition-colors"
                      >
                        <div>
                          <div className="font-medium text-sm">{source.ip}</div>
                          <div className="text-xs text-muted-foreground">
                            {source.country}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-sm">
                            {source.attacks} attacks
                          </div>
                          <Badge
                            variant="outline"
                            className={`text-xs ${
                              source.risk === "Critical"
                                ? "border-red-500 text-red-600"
                                : source.risk === "High"
                                  ? "border-orange-500 text-orange-600"
                                  : "border-yellow-500 text-yellow-600"
                            }`}
                          >
                            {source.risk}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Most Attacked URLs */}
              <Card className="bg-[#d1d5db59] dark:bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black dark:text-white">
                    <Link className="h-5 w-5" />
                    Most Attacked URLs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {attackedUrls.map((url, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-muted/50 hover:bg-muted/70 transition-colors"
                      >
                        <div>
                          <div className="font-medium text-sm font-mono">
                            {url.url}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {url.attacks} total attacks
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Badge variant="destructive" className="text-xs">
                            {url.blocked} blocked
                          </Badge>
                          <Badge
                            variant="outline"
                            className="text-xs border-yellow-500 text-yellow-600"
                          >
                            {url.alerted} alerted
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case "attacks":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-[#d1d5db59] dark:bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black dark:text-white">
                    <AlertTriangle className="h-5 w-5" />
                    Attack Summary by Type
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 mb-3">
                    <Input
                      placeholder="Search attack type or severity"
                      value={attackSearch}
                      onChange={(e) => {
                        setAttackSearch(e.target.value);
                        setAttackPage(1);
                      }}
                      className="w-80"
                    />
                  </div>

                  {(() => {
                    const pageSize = 5;
                    const q = attackSearch.toLowerCase();
                    const filtered = attackTypes.filter(
                      (a) =>
                        a.type.toLowerCase().includes(q) ||
                        a.severity.toLowerCase().includes(q),
                    );
                    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
                    const page = Math.min(attackPage, totalPages);
                    const start = (page - 1) * pageSize;
                    const rows = filtered.slice(start, start + pageSize);

                    return (
                      <>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Attack Type</TableHead>
                              <TableHead>Count</TableHead>
                              <TableHead>Severity</TableHead>
                              <TableHead>Status</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {rows.map((attack, index) => (
                              <TableRow
                                key={index}
                                className="cursor-pointer"
                                onClick={() => {
                                  setSelectedAttack(attack);
                                  setAttackModalOpen(true);
                                }}
                              >
                                <TableCell className="font-medium">{attack.type}</TableCell>
                                <TableCell>{attack.count}</TableCell>
                                <TableCell>
                                  <Badge className={`${getSeverityColor(attack.severity)} text-white`}>
                                    {attack.severity}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  <div className="text-xs">
                                    <div className="text-red-600">{attack.blocked} blocked</div>
                                    <div className="text-yellow-600">{attack.alerted} alerted</div>
                                  </div>
                                </TableCell>
                              </TableRow>
                            ))}
                            {rows.length === 0 && (
                              <TableRow>
                                <TableCell colSpan={4} className="text-center text-muted-foreground">No results</TableCell>
                              </TableRow>
                            )}
                          </TableBody>
                        </Table>
                        <Pagination className="mt-2">
                          <PaginationContent>
                            <PaginationItem>
                              <PaginationPrevious
                                href="#"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setAttackPage(Math.max(1, page - 1));
                                }}
                              />
                            </PaginationItem>
                            <div className="px-4 text-sm text-muted-foreground self-center">Page {page} of {totalPages}</div>
                            <PaginationItem>
                              <PaginationNext
                                href="#"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setAttackPage(Math.min(totalPages, page + 1));
                                }}
                              />
                            </PaginationItem>
                          </PaginationContent>
                        </Pagination>
                      </>
                    );
                  })()}

                  <Dialog open={attackModalOpen} onOpenChange={setAttackModalOpen}>
                    <DialogContent className="max-w-4xl">
                      <DialogHeader>
                        <DialogTitle>{selectedAttack ? selectedAttack.type : ""} Details</DialogTitle>
                        <DialogDescription>
                          Metrics and insights for {selectedAttack ? selectedAttack.type : ""}.
                        </DialogDescription>
                      </DialogHeader>

                      {selectedAttack && (
                        <div className="space-y-6">
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <div className="rounded border p-3">
                              <div className="text-xs text-muted-foreground">COUNT</div>
                              <div className="text-lg font-semibold">{selectedAttack.count}</div>
                            </div>
                            <div className="rounded border p-3">
                              <div className="text-xs text-muted-foreground">SEVERITY</div>
                              <div>
                                <Badge className={`${getSeverityColor(selectedAttack.severity)} text-white`}>
                                  {selectedAttack.severity}
                                </Badge>
                              </div>
                            </div>
                            <div className="rounded border p-3">
                              <div className="text-xs text-muted-foreground">BLOCKED</div>
                              <div className="text-lg font-semibold text-red-600">{selectedAttack.blocked}</div>
                            </div>
                            <div className="rounded border p-3">
                              <div className="text-xs text-muted-foreground">ALERTED</div>
                              <div className="text-lg font-semibold text-yellow-600">{selectedAttack.alerted}</div>
                            </div>
                          </div>

                          {(() => {
                            const key = attackTypeTrendMap[selectedAttack.type] as keyof (typeof attackTrendData)[number];
                            const series = attackTrendData.map((d) => ({ date: d.date, value: Number(d[key] ?? 0) }));
                            return (
                              <Card className="bg-muted/40">
                                <CardHeader>
                                  <CardTitle className="text-sm">Trend</CardTitle>
                                </CardHeader>
                                <CardContent>
                                  <ChartContainer
                                    config={{ value: { label: selectedAttack.type, color: "hsl(var(--waf-info))" } }}
                                    className="h-48"
                                  >
                                    <LineChart data={series}>
                                      <CartesianGrid strokeDasharray="3 3" />
                                      <XAxis dataKey="date" />
                                      <YAxis />
                                      <ChartTooltip content={<ChartTooltipContent />} />
                                      <Line type="monotone" dataKey="value" stroke="var(--color-value)" strokeWidth={2} />
                                    </LineChart>
                                  </ChartContainer>
                                </CardContent>
                              </Card>
                            );
                          })()}

                          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                            <Card>
                              <CardHeader>
                                <CardTitle className="text-sm">Top Targets</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <ul className="space-y-2 text-sm">
                                  {[...attackedUrls]
                                    .sort((a, b) => b.attacks - a.attacks)
                                    .slice(0, 5)
                                    .map((t, i) => (
                                      <li key={i} className="flex items-center justify-between">
                                        <span className="font-mono">{t.url}</span>
                                        <span className="text-muted-foreground">{t.attacks} attacks</span>
                                      </li>
                                    ))}
                                </ul>
                              </CardContent>
                            </Card>

                            <Card>
                              <CardHeader>
                                <CardTitle className="text-sm">Top Sources</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <ul className="space-y-2 text-sm">
                                  {[...topAttackSources]
                                    .sort((a, b) => b.attacks - a.attacks)
                                    .slice(0, 5)
                                    .map((s, i) => (
                                      <li key={i} className="flex items-center justify-between">
                                        <span>{s.ip} · {s.country}</span>
                                        <span className="text-muted-foreground">{s.attacks}</span>
                                      </li>
                                    ))}
                                </ul>
                              </CardContent>
                            </Card>
                          </div>

                          <Card>
                            <CardHeader>
                              <CardTitle className="text-sm">Sample Payloads</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="grid grid-cols-1 gap-2">
                                {(samplePayloadsByType[selectedAttack.type] || []).map((p, i) => (
                                  <pre key={i} className="rounded bg-black/90 text-white p-2 text-xs overflow-auto">{p}</pre>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>

              <Card className="bg-[#d1d5db59] dark:bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black dark:text-white">
                    <FileText className="h-5 w-5" />
                    WAF Rules & Signatures
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {wafRules.map((rule, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-muted/50 hover:bg-muted/70 transition-colors"
                      >
                        <div>
                          <div className="font-medium text-sm">{rule.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {rule.id}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-sm">
                            {rule.triggered} triggers
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {rule.category}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case "settings":
        return <SettingsPage />;

      case "bots":
        return <BotManagement />;

      case "policies":
        return <PolicyManagement />;

      case "integration":
        return <IntegrationManagement />;

      case "control-setup":
        return (
          <div className="space-y-6">
            <Card className="bg-[#d1d5db59] dark:bg-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <div>
                  <CardTitle className="text-black dark:text-white">
                    USER CONFIG
                  </CardTitle>
                  <CardDescription>
                    Manage users and registration
                  </CardDescription>
                </div>
                <Dialog open={userModalOpen} onOpenChange={setUserModalOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="ml-auto">
                      REGISTER USER
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Register User</DialogTitle>
                      <DialogDescription>
                        Fill out the details to register a user
                      </DialogDescription>
                    </DialogHeader>
                    <RegisterUsersForm
                      onSuccess={() => {
                        if (typeof window !== "undefined") {
                          window.dispatchEvent(
                            new CustomEvent("users:changed"),
                          );
                        }
                        setUserModalOpen(false);
                      }}
                    />
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <UserList />
              </CardContent>
            </Card>
          </div>
        );

      case "monitoring":
        return <LiveMonitor />;

      case "logs":
        return <RiskAndLogs />;

      default:
        return (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
              </h3>
              <p className="text-gray-600">
                Content for this section is being developed.
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
      <SidebarProvider>
        <TooltipProvider>
          <Sidebar variant="inset">
            <SidebarHeader>
              <div className="flex items-center gap-2 px-2 py-2">
                <Shield className="h-8 w-8 text-blue-600" />
                <div className="flex flex-col">
                  <span className="font-bold text-sm">SecureWAF</span>
                  <span className="text-xs text-muted-foreground">
                    Dashboard
                  </span>
                </div>
              </div>
            </SidebarHeader>

            <SidebarContent>
              {menuItems.map((item, index) => (
                <SidebarGroup key={index}>
                  {item.title && !item.items && (
                    <SidebarMenu>
                      <SidebarMenuItem>
                        <SidebarMenuButton
                          onClick={() => setActiveSection(item.id)}
                          isActive={activeSection === item.id}
                          tooltip={item.title}
                        >
                          <item.icon />
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    </SidebarMenu>
                  )}

                  {item.items && (
                    <>
                      <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
                      <SidebarGroupContent>
                        <SidebarMenu>
                          {item.items.map((subItem) => (
                            <SidebarMenuItem key={subItem.id}>
                              <SidebarMenuButton
                                onClick={() => setActiveSection(subItem.id)}
                                isActive={activeSection === subItem.id}
                                tooltip={subItem.title}
                              >
                                <subItem.icon />
                                <span>{subItem.title}</span>
                              </SidebarMenuButton>
                            </SidebarMenuItem>
                          ))}
                        </SidebarMenu>
                      </SidebarGroupContent>
                    </>
                  )}
                </SidebarGroup>
              ))}
            </SidebarContent>

            <SidebarFooter>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <Users />
                    <span>
                      {user ? (user.isAdmin ? "Admin" : "User") : "User"}
                    </span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    onClick={() => {
                      signOut();
                      navigate("/");
                    }}
                  >
                    <LogOut />
                    <span>Sign Out</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
          </Sidebar>
        </TooltipProvider>

        <SidebarInset>
          {/* Header */}
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 rounded-lg mx-4 mt-4 bg-white/80 dark:bg-slate-900/60 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-white/20 text-slate-900 dark:text-white">
            <SidebarTrigger className="-ml-1" />
            <div className="flex flex-1 items-center justify-between">
              <div className="flex items-center space-x-4">
                <h1 className="text-xl font-semibold text-black dark:text-white">
                  SecureWAF Dashboard
                </h1>
              </div>
              <div className="flex items-center space-x-4">
                <Badge
                  variant="outline"
                  className="bg-green-50 text-green-700 border-green-200"
                >
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                  Active Protection
                </Badge>
                <CurrentTime />
                <ThemeToggle />
                <UserAvatar />
              </div>
            </div>
          </header>

          {/* Main Content */}
          <div className="flex-1 p-6">
            {/* Overview Cards */}

            {/* Dynamic Content Based on Active Section */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <Suspense
                  fallback={
                    <div className="text-sm text-muted-foreground">
                      Loading…
                    </div>
                  }
                >
                  {renderContent()}
                </Suspense>
              </motion.div>
            </AnimatePresence>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

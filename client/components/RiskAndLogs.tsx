import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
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
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  FileText,
  Search,
  Filter,
  Download,
  Upload,
  Calendar,
  Clock,
  AlertTriangle,
  Shield,
  Target,
  TrendingUp,
  BarChart3,
  Database,
  Eye,
  EyeOff,
  ExternalLink,
  RefreshCw,
  Settings,
  Activity,
  Globe,
  Users,
  Server,
  Lock,
  Unlock,
  CheckCircle,
  XCircle,
  Info,
  AlertCircle,
  Zap,
  Bug,
  Code,
  Archive,
  History,
  Gauge,
  Plus,
} from "lucide-react";

// Mock forensic data
const forensicLogs = [
  {
    id: "log_001",
    timestamp: "2024-01-15 14:32:15.234",
    severity: "Critical",
    eventType: "SQL Injection",
    source: "192.168.1.100",
    target: "/api/users",
    method: "POST",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    payload: "' UNION SELECT password FROM users WHERE id=1--",
    response: "403 Forbidden",
    riskScore: 95,
    location: "Moscow, Russia",
    sessionId: "sess_abc123def456",
    blocked: true,
    ruleId: "RULE_SQL_001",
  },
  {
    id: "log_002",
    timestamp: "2024-01-15 14:31:48.567",
    severity: "High",
    eventType: "XSS Attack",
    source: "10.0.0.45",
    target: "/search",
    method: "GET",
    userAgent: "curl/7.68.0",
    payload: "<script>alert(document.cookie)</script>",
    response: "200 OK",
    riskScore: 88,
    location: "Beijing, China",
    sessionId: "sess_xyz789ghi012",
    blocked: true,
    ruleId: "RULE_XSS_002",
  },
  {
    id: "log_003",
    timestamp: "2024-01-15 14:30:22.891",
    severity: "Medium",
    eventType: "Path Traversal",
    source: "172.16.0.23",
    target: "/../../../etc/passwd",
    method: "GET",
    userAgent: "python-requests/2.28.1",
    payload: "../../../etc/passwd",
    response: "404 Not Found",
    riskScore: 72,
    location: "Kiev, Ukraine",
    sessionId: "sess_mno345pqr678",
    blocked: true,
    ruleId: "RULE_PATH_003",
  },
  {
    id: "log_004",
    timestamp: "2024-01-15 14:29:15.123",
    severity: "Low",
    eventType: "Bot Activity",
    source: "203.0.113.0",
    target: "/robots.txt",
    method: "GET",
    userAgent: "Googlebot/2.1 (+http://www.google.com/bot.html)",
    payload: "Legitimate crawler request",
    response: "200 OK",
    riskScore: 25,
    location: "Mountain View, USA",
    sessionId: "sess_stu901vwx234",
    blocked: false,
    ruleId: "RULE_BOT_ALLOW",
  },
];

const riskTrends = [
  {
    date: "Jan 8",
    highRisk: 234,
    mediumRisk: 567,
    lowRisk: 891,
    avgScore: 6.2,
  },
  {
    date: "Jan 9",
    highRisk: 298,
    mediumRisk: 634,
    lowRisk: 923,
    avgScore: 6.8,
  },
  {
    date: "Jan 10",
    highRisk: 189,
    mediumRisk: 445,
    lowRisk: 778,
    avgScore: 5.4,
  },
  {
    date: "Jan 11",
    highRisk: 356,
    mediumRisk: 723,
    lowRisk: 1024,
    avgScore: 7.3,
  },
  {
    date: "Jan 12",
    highRisk: 267,
    mediumRisk: 589,
    lowRisk: 845,
    avgScore: 6.1,
  },
  {
    date: "Jan 13",
    highRisk: 423,
    mediumRisk: 812,
    lowRisk: 1156,
    avgScore: 8.2,
  },
  {
    date: "Jan 14",
    highRisk: 345,
    mediumRisk: 678,
    lowRisk: 934,
    avgScore: 7.1,
  },
];

const riskCategories = [
  { category: "SQL Injection", score: 92, incidents: 234, trend: "+15%" },
  { category: "XSS Attacks", score: 88, incidents: 156, trend: "+8%" },
  { category: "CSRF", score: 75, incidents: 89, trend: "-3%" },
  { category: "Path Traversal", score: 82, incidents: 67, trend: "+12%" },
  { category: "Bot Attacks", score: 65, incidents: 445, trend: "+22%" },
  { category: "DDoS", score: 95, incidents: 23, trend: "-5%" },
];

const incidentTimeline = [
  {
    id: "inc_001",
    type: "Major Incident",
    title: "Coordinated SQL Injection Campaign",
    description:
      "Large-scale automated SQL injection attacks targeting user authentication endpoints",
    startTime: "2024-01-15 12:00:00",
    endTime: "2024-01-15 14:30:00",
    duration: "2h 30m",
    severity: "Critical",
    affectedSystems: ["User API", "Admin Panel"],
    attackers: 45,
    requests: 15678,
    mitigationActions: [
      "Auto-blocking enabled",
      "Rate limiting applied",
      "Geographic filtering activated",
    ],
    status: "Resolved",
  },
  {
    id: "inc_002",
    type: "Security Event",
    title: "Suspicious Bot Activity Spike",
    description:
      "Unusual increase in automated traffic from Eastern European IP ranges",
    startTime: "2024-01-15 08:15:00",
    endTime: "2024-01-15 11:45:00",
    duration: "3h 30m",
    severity: "Medium",
    affectedSystems: ["Main Website", "API Gateway"],
    attackers: 23,
    requests: 8934,
    mitigationActions: ["Challenge response enabled", "Bot detection enhanced"],
    status: "Monitoring",
  },
];

const logSources = [
  {
    source: "WAF Engine",
    logs: 45678,
    status: "Active",
    lastUpdate: "2 minutes ago",
  },
  {
    source: "API Gateway",
    logs: 23456,
    status: "Active",
    lastUpdate: "1 minute ago",
  },
  {
    source: "Load Balancer",
    logs: 34567,
    status: "Active",
    lastUpdate: "3 minutes ago",
  },
  {
    source: "Application Logs",
    logs: 12345,
    status: "Active",
    lastUpdate: "5 minutes ago",
  },
  {
    source: "System Events",
    logs: 8901,
    status: "Warning",
    lastUpdate: "10 minutes ago",
  },
];

const riskScoreDistribution = [
  { range: "0-20 (Low)", count: 12456, percentage: 65, color: "#22c55e" },
  { range: "21-40 (Low-Med)", count: 3456, percentage: 18, color: "#84cc16" },
  { range: "41-60 (Medium)", count: 2345, percentage: 12, color: "#eab308" },
  { range: "61-80 (High)", count: 789, percentage: 4, color: "#f97316" },
  { range: "81-100 (Critical)", count: 234, percentage: 1, color: "#ef4444" },
];

export default function RiskAndLogs() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState("7d");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [showPayload, setShowPayload] = useState<{ [key: string]: boolean }>(
    {},
  );
  const [logType, setLogType] = useState("security");

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "critical":
        return "bg-red-500 text-white";
      case "high":
        return "bg-orange-500 text-white";
      case "medium":
        return "bg-yellow-500 text-white";
      case "low":
        return "bg-green-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getRiskScoreColor = (score: number) => {
    if (score >= 80) return "text-red-600";
    if (score >= 60) return "text-orange-600";
    if (score >= 40) return "text-yellow-600";
    return "text-green-600";
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "resolved":
        return "text-green-600 bg-green-50 border-green-200";
      case "monitoring":
        return "text-blue-600 bg-blue-50 border-blue-200";
      case "investigating":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "active":
        return "text-red-600 bg-red-50 border-red-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const togglePayloadVisibility = (logId: string) => {
    setShowPayload((prev) => ({
      ...prev,
      [logId]: !prev[logId],
    }));
  };

  const filteredLogs = forensicLogs.filter((log) => {
    const matchesSeverity =
      severityFilter === "all" || log.severity.toLowerCase() === severityFilter;
    const matchesSearch =
      log.eventType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.source.includes(searchTerm) ||
      log.target.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSeverity && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-black dark:text-white">
            Risk & Logs
          </h2>
          <p className="text-sm text-muted-foreground">
            Historical analysis, risk scoring, and comprehensive forensic data
            for security investigations
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge
            variant="outline"
            className="bg-blue-50 text-blue-700 border-blue-200"
          >
            <Database className="h-4 w-4 mr-1" />
            {forensicLogs.length.toLocaleString()} Total Logs
          </Badge>
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1d">Last 24h</SelectItem>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
              <SelectItem value="90d">Last 90 Days</SelectItem>
            </SelectContent>
          </Select>
          <Button size="sm" variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Risk Overview Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Average Risk Score
            </CardTitle>
            <Gauge className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">7.1</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-red-500" />
              +0.3 from last week
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              High-Risk Events
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">345</div>
            <p className="text-xs text-muted-foreground">Last 7 days</p>
          </CardContent>
        </Card>

        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Incident Response Time
            </CardTitle>
            <Clock className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">4.2m</div>
            <p className="text-xs text-muted-foreground">
              Average response time
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              False Positive Rate
            </CardTitle>
            <Target className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">2.3%</div>
            <Progress value={2.3} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Risk & Logs Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-6"
      >
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="logs">Security Logs</TabsTrigger>
          <TabsTrigger value="risk">Risk Analysis</TabsTrigger>
          <TabsTrigger value="forensics">Forensics</TabsTrigger>
          <TabsTrigger value="incidents">Incidents</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Risk Trend Analysis */}
            <Card className="bg-[#d1d5db59] dark:bg-cardcol-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Risk Score Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    highRisk: { label: "High Risk", color: "#ef4444" },
                    mediumRisk: { label: "Medium Risk", color: "#f97316" },
                    lowRisk: { label: "Low Risk", color: "#22c55e" },
                    avgScore: { label: "Average Score", color: "#8b5cf6" },
                  }}
                  className="h-80"
                >
                  <AreaChart data={riskTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Area
                      type="monotone"
                      dataKey="highRisk"
                      stackId="1"
                      stroke="#ef4444"
                      fill="#ef4444"
                      fillOpacity={0.8}
                    />
                    <Area
                      type="monotone"
                      dataKey="mediumRisk"
                      stackId="1"
                      stroke="#f97316"
                      fill="#f97316"
                      fillOpacity={0.8}
                    />
                    <Area
                      type="monotone"
                      dataKey="lowRisk"
                      stackId="1"
                      stroke="#22c55e"
                      fill="#22c55e"
                      fillOpacity={0.8}
                    />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Risk Score Distribution */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Risk Score Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    count: { label: "Count", color: "#8b5cf6" },
                  }}
                  className="h-64"
                >
                  <PieChart>
                    <Pie
                      data={riskScoreDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                      label={({ percentage }) => `${percentage}%`}
                    >
                      {riskScoreDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ChartContainer>
                <div className="mt-4 space-y-2">
                  {riskScoreDistribution.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span>{item.range}</span>
                      </div>
                      <span className="font-medium">
                        {item.count.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Risk Categories */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Top Risk Categories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {riskCategories.map((category, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">
                          {category.category}
                        </span>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-sm font-bold ${getRiskScoreColor(category.score)}`}
                          >
                            {category.score}
                          </span>
                          <Badge
                            variant="outline"
                            className={
                              category.trend.startsWith("+")
                                ? "text-red-600"
                                : "text-green-600"
                            }
                          >
                            {category.trend}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{category.incidents} incidents</span>
                        <Progress value={category.score} className="w-24 h-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="logs" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search logs..."
                  className="pl-8 w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Severities</SelectItem>
                  <SelectItem value="critical">Critical Only</SelectItem>
                  <SelectItem value="high">High Only</SelectItem>
                  <SelectItem value="medium">Medium Only</SelectItem>
                  <SelectItem value="low">Low Only</SelectItem>
                </SelectContent>
              </Select>
              <Select value={logType} onValueChange={setLogType}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="security">Security Events</SelectItem>
                  <SelectItem value="access">Access Logs</SelectItem>
                  <SelectItem value="system">System Events</SelectItem>
                  <SelectItem value="audit">Audit Logs</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <Button size="sm" variant="outline">
                <RefreshCw className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Advanced
              </Button>
            </div>
          </div>

          <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Security Event Logs
                <Badge variant="outline">{filteredLogs.length} events</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Event Type</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead>Target</TableHead>
                    <TableHead>Risk Score</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-mono text-xs">
                        {log.timestamp}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Badge
                            className={getSeverityColor(log.severity)}
                            variant="secondary"
                          >
                            {log.severity}
                          </Badge>
                          <span className="text-sm">{log.eventType}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-mono">{log.source}</div>
                          <div className="text-xs text-muted-foreground">
                            {log.location}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-mono">
                            {log.method} {log.target}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {log.response}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-bold ${getRiskScoreColor(log.riskScore)}`}
                          >
                            {log.riskScore}
                          </span>
                          <Progress
                            value={log.riskScore}
                            className="w-16 h-2"
                          />
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            log.blocked
                              ? "text-red-600 bg-red-50 border-red-200"
                              : "text-green-600 bg-green-50 border-green-200"
                          }
                        >
                          {log.blocked ? "Blocked" : "Allowed"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => togglePayloadVisibility(log.id)}
                          >
                            {showPayload[log.id] ? (
                              <EyeOff className="h-3 w-3" />
                            ) : (
                              <Code className="h-3 w-3" />
                            )}
                          </Button>
                          <Button size="sm" variant="outline">
                            <ExternalLink className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="risk" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Risk Assessment Matrix */}
            <Card className="bg-[#d1d5db59] dark:bg-cardcol-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Risk Assessment Matrix
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-2 mb-4">
                  <div className="text-center text-xs font-medium">Impact</div>
                  <div className="text-center text-xs">Low</div>
                  <div className="text-center text-xs">Medium</div>
                  <div className="text-center text-xs">High</div>
                  <div className="text-center text-xs">Critical</div>

                  <div className="text-xs font-medium">Critical</div>
                  <div className="bg-yellow-200 p-2 text-center text-xs">3</div>
                  <div className="bg-orange-300 p-2 text-center text-xs">6</div>
                  <div className="bg-red-400 p-2 text-center text-xs">12</div>
                  <div className="bg-red-600 p-2 text-center text-xs text-white">
                    23
                  </div>

                  <div className="text-xs font-medium">High</div>
                  <div className="bg-green-200 p-2 text-center text-xs">2</div>
                  <div className="bg-yellow-300 p-2 text-center text-xs">8</div>
                  <div className="bg-orange-400 p-2 text-center text-xs">
                    15
                  </div>
                  <div className="bg-red-500 p-2 text-center text-xs text-white">
                    34
                  </div>

                  <div className="text-xs font-medium">Medium</div>
                  <div className="bg-green-300 p-2 text-center text-xs">1</div>
                  <div className="bg-green-400 p-2 text-center text-xs">4</div>
                  <div className="bg-yellow-400 p-2 text-center text-xs">
                    11
                  </div>
                  <div className="bg-orange-500 p-2 text-center text-xs">
                    28
                  </div>

                  <div className="text-xs font-medium">Low</div>
                  <div className="bg-green-400 p-2 text-center text-xs">0</div>
                  <div className="bg-green-400 p-2 text-center text-xs">1</div>
                  <div className="bg-green-500 p-2 text-center text-xs">3</div>
                  <div className="bg-yellow-500 p-2 text-center text-xs">7</div>
                </div>
                <div className="text-xs text-muted-foreground">
                  Numbers represent active threats in each risk category
                </div>
              </CardContent>
            </Card>

            {/* Risk Factors */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Top Risk Factors
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      factor: "Unpatched Vulnerabilities",
                      weight: 92,
                      impact: "Critical",
                    },
                    {
                      factor: "Weak Authentication",
                      weight: 88,
                      impact: "High",
                    },
                    {
                      factor: "Suspicious IP Ranges",
                      weight: 75,
                      impact: "Medium",
                    },
                    {
                      factor: "Unusual Traffic Patterns",
                      weight: 67,
                      impact: "Medium",
                    },
                    {
                      factor: "Failed Login Attempts",
                      weight: 54,
                      impact: "Low",
                    },
                  ].map((factor, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <div>
                        <div className="text-sm font-medium">
                          {factor.factor}
                        </div>
                        <Badge
                          variant="outline"
                          className={getSeverityColor(factor.impact)}
                        >
                          {factor.impact}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={factor.weight} className="w-16 h-2" />
                        <span className="text-sm font-bold">
                          {factor.weight}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Risk Mitigation Actions */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Risk Mitigation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      action: "Auto-blocking high-risk IPs",
                      status: "Active",
                      effectiveness: "95%",
                    },
                    {
                      action: "Rate limiting suspicious sources",
                      status: "Active",
                      effectiveness: "88%",
                    },
                    {
                      action: "Challenge-response for medium risk",
                      status: "Active",
                      effectiveness: "82%",
                    },
                    {
                      action: "Geographic filtering",
                      status: "Enabled",
                      effectiveness: "76%",
                    },
                    {
                      action: "Behavioral analysis",
                      status: "Monitoring",
                      effectiveness: "91%",
                    },
                  ].map((mitigation, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 border rounded"
                    >
                      <div>
                        <div className="text-sm font-medium">
                          {mitigation.action}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Effectiveness: {mitigation.effectiveness}
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className="text-green-600 bg-green-50 border-green-200"
                      >
                        {mitigation.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="forensics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Forensic Investigation Tools */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bug className="h-5 w-5" />
                  Forensic Investigation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Search Query</Label>
                  <Textarea
                    placeholder="source:192.168.1.0/24 AND eventType:SQL_INJECTION AND timestamp:[2024-01-15 TO 2024-01-16]"
                    className="h-20"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Time Range</Label>
                    <Select defaultValue="custom">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1h">Last Hour</SelectItem>
                        <SelectItem value="24h">Last 24 Hours</SelectItem>
                        <SelectItem value="7d">Last 7 Days</SelectItem>
                        <SelectItem value="custom">Custom Range</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Evidence Type</Label>
                    <Select defaultValue="all">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Evidence</SelectItem>
                        <SelectItem value="network">Network Logs</SelectItem>
                        <SelectItem value="application">
                          Application Logs
                        </SelectItem>
                        <SelectItem value="system">System Events</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button className="w-full">
                  <Search className="h-4 w-4 mr-2" />
                  Start Investigation
                </Button>
              </CardContent>
            </Card>

            {/* Evidence Chain */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Archive className="h-5 w-5" />
                  Evidence Chain
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      type: "Network Log",
                      hash: "a1b2c3d4e5f6",
                      timestamp: "14:32:15",
                      verified: true,
                    },
                    {
                      type: "WAF Log",
                      hash: "f6e5d4c3b2a1",
                      timestamp: "14:32:16",
                      verified: true,
                    },
                    {
                      type: "Application Log",
                      hash: "1a2b3c4d5e6f",
                      timestamp: "14:32:17",
                      verified: true,
                    },
                    {
                      type: "System Event",
                      hash: "6f5e4d3c2b1a",
                      timestamp: "14:32:18",
                      verified: false,
                    },
                  ].map((evidence, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 border rounded"
                    >
                      <div>
                        <div className="text-sm font-medium">
                          {evidence.type}
                        </div>
                        <div className="text-xs text-muted-foreground font-mono">
                          {evidence.hash}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs">{evidence.timestamp}</div>
                        {evidence.verified ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-500" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Log Sources Status */}
            <Card className="bg-[#d1d5db59] dark:bg-cardcol-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Log Sources Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Source</TableHead>
                      <TableHead>Log Count</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Update</TableHead>
                      <TableHead>Retention</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {logSources.map((source, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          {source.source}
                        </TableCell>
                        <TableCell>{source.logs.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={
                              source.status === "Active"
                                ? "text-green-600 bg-green-50 border-green-200"
                                : "text-yellow-600 bg-yellow-50 border-yellow-200"
                            }
                          >
                            {source.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">
                          {source.lastUpdate}
                        </TableCell>
                        <TableCell className="text-sm">90 days</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button size="sm" variant="outline">
                              <Settings className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Download className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="incidents" className="space-y-6">
          <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                Security Incident Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {incidentTimeline.map((incident) => (
                  <div
                    key={incident.id}
                    className="border-l-4 border-red-500 pl-4"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge
                            className={getSeverityColor(incident.severity)}
                          >
                            {incident.severity}
                          </Badge>
                          <span className="font-medium">{incident.title}</span>
                          <Badge
                            variant="outline"
                            className={getStatusColor(incident.status)}
                          >
                            {incident.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          {incident.description}
                        </p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium">Duration:</span>{" "}
                            {incident.duration}
                          </div>
                          <div>
                            <span className="font-medium">Attackers:</span>{" "}
                            {incident.attackers}
                          </div>
                          <div>
                            <span className="font-medium">Requests:</span>{" "}
                            {incident.requests.toLocaleString()}
                          </div>
                          <div>
                            <span className="font-medium">Systems:</span>{" "}
                            {incident.affectedSystems.join(", ")}
                          </div>
                        </div>
                        <div className="mt-3">
                          <span className="font-medium text-sm">
                            Mitigation Actions:
                          </span>
                          <ul className="mt-1 text-sm text-muted-foreground">
                            {incident.mitigationActions.map((action, index) => (
                              <li
                                key={index}
                                className="flex items-center gap-2"
                              >
                                <CheckCircle className="h-3 w-3 text-green-500" />
                                {action}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="text-right text-sm text-muted-foreground">
                        <div>{incident.startTime}</div>
                        <div>to</div>
                        <div>{incident.endTime}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Generate Reports */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Generate Security Report
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Report Type</Label>
                  <Select defaultValue="security">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="security">Security Summary</SelectItem>
                      <SelectItem value="risk">Risk Assessment</SelectItem>
                      <SelectItem value="incident">Incident Report</SelectItem>
                      <SelectItem value="compliance">
                        Compliance Report
                      </SelectItem>
                      <SelectItem value="forensic">
                        Forensic Analysis
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Time Period</Label>
                  <Select defaultValue="7d">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="24h">Last 24 Hours</SelectItem>
                      <SelectItem value="7d">Last 7 Days</SelectItem>
                      <SelectItem value="30d">Last 30 Days</SelectItem>
                      <SelectItem value="90d">Last 90 Days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Format</Label>
                  <Select defaultValue="pdf">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF Report</SelectItem>
                      <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                      <SelectItem value="csv">CSV Data</SelectItem>
                      <SelectItem value="json">JSON Export</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </CardContent>
            </Card>

            {/* Scheduled Reports */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Scheduled Reports
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      name: "Weekly Security Summary",
                      schedule: "Every Monday 9:00 AM",
                      enabled: true,
                    },
                    {
                      name: "Monthly Risk Assessment",
                      schedule: "1st of each month",
                      enabled: true,
                    },
                    {
                      name: "Daily Incident Summary",
                      schedule: "Every day 6:00 PM",
                      enabled: false,
                    },
                    {
                      name: "Quarterly Compliance Report",
                      schedule: "Every 3 months",
                      enabled: true,
                    },
                  ].map((report, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 border rounded"
                    >
                      <div>
                        <div className="font-medium text-sm">{report.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {report.schedule}
                        </div>
                      </div>
                      <Switch checked={report.enabled} />
                    </div>
                  ))}
                </div>
                <Button size="sm" variant="outline" className="w-full mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Schedule
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Status Alert */}
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Risk analysis system is active. Current average risk score:
          <span className="font-medium"> 7.1/10</span>.
          <span className="font-medium"> 345 high-risk events</span> detected in
          the last 7 days. All forensic systems operational.
        </AlertDescription>
      </Alert>
    </div>
  );
}

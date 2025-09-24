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
  Bot,
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Activity,
  TrendingUp,
  Globe,
  Clock,
  Brain,
  Target,
  Filter,
  Plus,
  Trash2,
  Eye,
  Settings,
  Download,
  RefreshCw,
  Search,
  BarChart3,
  Users,
  Zap,
  Lock,
  Unlock,
  Ban,
  Play,
  Pause,
  Info,
  Bell,
} from "lucide-react";

// Mock data for bot management
const botTrafficData = [
  {
    time: "00:00",
    totalBots: 1240,
    goodBots: 890,
    suspiciousBots: 250,
    maliciousBots: 100,
  },
  {
    time: "04:00",
    totalBots: 980,
    goodBots: 720,
    suspiciousBots: 180,
    maliciousBots: 80,
  },
  {
    time: "08:00",
    totalBots: 1560,
    goodBots: 1120,
    suspiciousBots: 310,
    maliciousBots: 130,
  },
  {
    time: "12:00",
    totalBots: 2340,
    goodBots: 1680,
    suspiciousBots: 460,
    maliciousBots: 200,
  },
  {
    time: "16:00",
    totalBots: 1890,
    goodBots: 1350,
    suspiciousBots: 380,
    maliciousBots: 160,
  },
  {
    time: "20:00",
    totalBots: 1450,
    goodBots: 1040,
    suspiciousBots: 290,
    maliciousBots: 120,
  },
];

const botClassificationData = [
  {
    category: "Search Engine Crawlers",
    count: 4520,
    percentage: 45,
    color: "#22c55e",
  },
  {
    category: "Social Media Bots",
    count: 2340,
    percentage: 23,
    color: "#3b82f6",
  },
  {
    category: "Monitoring & Uptime",
    count: 1560,
    percentage: 15,
    color: "#8b5cf6",
  },
  { category: "SEO Tools", count: 890, percentage: 9, color: "#f59e0b" },
  { category: "Malicious Bots", count: 520, percentage: 5, color: "#ef4444" },
  {
    category: "Unknown/Suspicious",
    count: 300,
    percentage: 3,
    color: "#64748b",
  },
];

const detectedBots = [
  {
    id: "bot_001",
    userAgent: "Googlebot/2.1 (+http://www.google.com/bot.html)",
    type: "Search Crawler",
    classification: "Good Bot",
    requests: 1240,
    ips: 45,
    reputation: 95,
    status: "Allowed",
    lastSeen: "2 minutes ago",
    behavior: "Normal crawling pattern",
  },
  {
    id: "bot_002",
    userAgent: "python-requests/2.28.1",
    type: "Automated Script",
    classification: "Suspicious",
    requests: 890,
    ips: 12,
    reputation: 35,
    status: "Rate Limited",
    lastSeen: "5 minutes ago",
    behavior: "High request frequency",
  },
  {
    id: "bot_003",
    userAgent:
      "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
    type: "Search Crawler",
    classification: "Good Bot",
    requests: 567,
    ips: 23,
    reputation: 92,
    status: "Allowed",
    lastSeen: "1 minute ago",
    behavior: "Legitimate crawling",
  },
  {
    id: "bot_004",
    userAgent: "scrapy-redis/0.6.8",
    type: "Web Scraper",
    classification: "Malicious",
    requests: 2340,
    ips: 5,
    reputation: 15,
    status: "Blocked",
    lastSeen: "30 seconds ago",
    behavior: "Aggressive scraping, ignoring robots.txt",
  },
  {
    id: "bot_005",
    userAgent: "facebookexternalhit/1.1",
    type: "Social Media",
    classification: "Good Bot",
    requests: 234,
    ips: 8,
    reputation: 88,
    status: "Allowed",
    lastSeen: "3 minutes ago",
    behavior: "Link preview requests",
  },
];

const threatIntelligence = [
  {
    source: "Emerging Threats",
    category: "Credential Stuffing",
    confidence: 95,
    activeThreats: 45,
    blockedIps: 1240,
    status: "Active",
  },
  {
    source: "AbuseIPDB",
    category: "Botnet Activity",
    confidence: 88,
    activeThreats: 23,
    blockedIps: 567,
    status: "Active",
  },
  {
    source: "Spamhaus",
    category: "Click Fraud",
    confidence: 78,
    activeThreats: 12,
    blockedIps: 234,
    status: "Active",
  },
  {
    source: "MISP",
    category: "DDoS Botnet",
    confidence: 92,
    activeThreats: 67,
    blockedIps: 890,
    status: "Active",
  },
];

const botMitigationActions = [
  { action: "Block", count: 2340, percentage: 45 },
  { action: "Rate Limit", count: 1560, percentage: 30 },
  { action: "Challenge", count: 890, percentage: 17 },
  { action: "Allow", count: 420, percentage: 8 },
];

const goodBotWhitelist = [
  { name: "Googlebot", pattern: "*googlebot*", enabled: true, requests: 1240 },
  { name: "Bingbot", pattern: "*bingbot*", enabled: true, requests: 567 },
  {
    name: "Facebook Crawler",
    pattern: "*facebookexternalhit*",
    enabled: true,
    requests: 234,
  },
  {
    name: "Twitter Bot",
    pattern: "*twitterbot*",
    enabled: true,
    requests: 189,
  },
  {
    name: "LinkedIn Bot",
    pattern: "*linkedinbot*",
    enabled: false,
    requests: 0,
  },
];

const behaviorPatterns = [
  {
    pattern: "Rapid Sequential Requests",
    risk: "High",
    detected: 34,
    action: "Rate Limit",
    description: "More than 10 requests per second from single IP",
  },
  {
    pattern: "Headless Browser Fingerprint",
    risk: "Medium",
    detected: 67,
    action: "Challenge",
    description: "Browser fingerprint indicates automation",
  },
  {
    pattern: "Robots.txt Violations",
    risk: "High",
    detected: 23,
    action: "Block",
    description: "Accessing disallowed paths in robots.txt",
  },
  {
    pattern: "Session Anomalies",
    risk: "Medium",
    detected: 45,
    action: "Monitor",
    description: "Unusual session behavior patterns",
  },
  {
    pattern: "Distributed Requests",
    risk: "Critical",
    detected: 12,
    action: "Block",
    description: "Coordinated requests from multiple IPs",
  },
];

export default function BotManagement() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedTimeframe, setSelectedTimeframe] = useState("24h");
  const [detectionMode, setDetectionMode] = useState("automatic");

  const getBotClassificationColor = (classification: string) => {
    switch (classification.toLowerCase()) {
      case "good bot":
        return "bg-green-500 text-white";
      case "suspicious":
        return "bg-yellow-500 text-white";
      case "malicious":
        return "bg-red-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "allowed":
        return "text-green-600 bg-green-50 border-green-200";
      case "blocked":
        return "text-red-600 bg-red-50 border-red-200";
      case "rate limited":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "challenged":
        return "text-blue-600 bg-blue-50 border-blue-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case "critical":
        return "text-red-700 bg-red-100";
      case "high":
        return "text-orange-700 bg-orange-100";
      case "medium":
        return "text-yellow-700 bg-yellow-100";
      case "low":
        return "text-green-700 bg-green-100";
      default:
        return "text-gray-700 bg-gray-100";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-black dark:text-white">
            Bot Management
          </h2>
          <p className="text-sm text-muted-foreground">
            Advanced bot detection and mitigation with multi-layered protection
            strategies
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge
            variant="outline"
            className="bg-blue-50 text-blue-700 border-blue-200"
          >
            <Bot className="h-4 w-4 mr-1" />
            Detection Active
          </Badge>
          <Select
            value={selectedTimeframe}
            onValueChange={setSelectedTimeframe}
          >
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1h">Last Hour</SelectItem>
              <SelectItem value="24h">Last 24h</SelectItem>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
            </SelectContent>
          </Select>
          <Button size="sm" variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Overview Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Bot Traffic
            </CardTitle>
            <Bot className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89,247</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-green-500" />
              +15% from last period
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Good Bots</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">64,180</div>
            <p className="text-xs text-muted-foreground">
              72% of total bot traffic
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Blocked Bots</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">18,924</div>
            <p className="text-xs text-muted-foreground">
              21% blocked this period
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Detection Accuracy
            </CardTitle>
            <Target className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">97.3%</div>
            <Progress value={97.3} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Bot Management Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-6"
      >
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="detection">Detection</TabsTrigger>
          <TabsTrigger value="mitigation">Mitigation</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="intelligence">Intelligence</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Bot Traffic Timeline */}
            <Card className="bg-[#d1d5db59] dark:bg-cardcol-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Bot Traffic Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    totalBots: { label: "Total Bots", color: "#8b5cf6" },
                    goodBots: { label: "Good Bots", color: "#22c55e" },
                    suspiciousBots: { label: "Suspicious", color: "#f59e0b" },
                    maliciousBots: { label: "Malicious", color: "#ef4444" },
                  }}
                  className="h-80"
                >
                  <AreaChart data={botTrafficData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Area
                      type="monotone"
                      dataKey="goodBots"
                      stackId="1"
                      stroke="#22c55e"
                      fill="#22c55e"
                      fillOpacity={0.8}
                    />
                    <Area
                      type="monotone"
                      dataKey="suspiciousBots"
                      stackId="1"
                      stroke="#f59e0b"
                      fill="#f59e0b"
                      fillOpacity={0.8}
                    />
                    <Area
                      type="monotone"
                      dataKey="maliciousBots"
                      stackId="1"
                      stroke="#ef4444"
                      fill="#ef4444"
                      fillOpacity={0.8}
                    />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Bot Classification Distribution */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Bot Classification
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
                      data={botClassificationData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                      label={({ percentage }) => `${percentage}%`}
                    >
                      {botClassificationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ChartContainer>
                <div className="mt-4 space-y-2">
                  {botClassificationData.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span>{item.category}</span>
                      </div>
                      <span className="font-medium">
                        {item.count.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Mitigation Actions */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Mitigation Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {botMitigationActions.map((action, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">
                          {action.action}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {action.count.toLocaleString()} ({action.percentage}%)
                        </span>
                      </div>
                      <Progress value={action.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="detection" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Detection Engine Status */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  Detection Engine
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Machine Learning Detection</Label>
                    <p className="text-xs text-muted-foreground">
                      AI-powered bot behavior analysis
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Behavioral Analysis</Label>
                    <p className="text-xs text-muted-foreground">
                      Pattern recognition for bot activities
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Fingerprint Analysis</Label>
                    <p className="text-xs text-muted-foreground">
                      Browser and device fingerprinting
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Real-time Analysis</Label>
                    <p className="text-xs text-muted-foreground">
                      Live traffic inspection
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            {/* Detection Patterns */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Behavior Patterns
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {behaviorPatterns.map((pattern, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">
                          {pattern.pattern}
                        </span>
                        <Badge className={getRiskColor(pattern.risk)}>
                          {pattern.risk}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        {pattern.description}
                      </p>
                      <div className="flex items-center justify-between text-xs">
                        <span>Detected: {pattern.detected} times</span>
                        <Badge variant="outline">{pattern.action}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Detected Bots Table */}
            <Card className="bg-[#d1d5db59] dark:bg-cardcol-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  Recently Detected Bots
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User Agent</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Classification</TableHead>
                      <TableHead>Requests</TableHead>
                      <TableHead>Reputation</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {detectedBots.map((bot) => (
                      <TableRow key={bot.id}>
                        <TableCell className="max-w-xs">
                          <div className="truncate font-mono text-xs">
                            {bot.userAgent}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {bot.lastSeen}
                          </div>
                        </TableCell>
                        <TableCell>{bot.type}</TableCell>
                        <TableCell>
                          <Badge
                            className={getBotClassificationColor(
                              bot.classification,
                            )}
                          >
                            {bot.classification}
                          </Badge>
                        </TableCell>
                        <TableCell>{bot.requests.toLocaleString()}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress
                              value={bot.reputation}
                              className="w-16 h-2"
                            />
                            <span className="text-xs">{bot.reputation}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={getStatusColor(bot.status)}
                          >
                            {bot.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            {bot.status === "Allowed" ? (
                              <Button size="sm" variant="outline">
                                <Ban className="h-3 w-3" />
                              </Button>
                            ) : (
                              <Button size="sm" variant="outline">
                                <CheckCircle className="h-3 w-3" />
                              </Button>
                            )}
                            <Button size="sm" variant="outline">
                              <Info className="h-3 w-3" />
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

        <TabsContent value="mitigation" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Mitigation Strategies */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Mitigation Strategies
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Rate Limiting</Label>
                    <p className="text-xs text-muted-foreground">
                      Limit requests per time window
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>CAPTCHA Challenge</Label>
                    <p className="text-xs text-muted-foreground">
                      Challenge suspicious traffic
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>JavaScript Challenge</Label>
                    <p className="text-xs text-muted-foreground">
                      Browser verification challenge
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>IP Blocking</Label>
                    <p className="text-xs text-muted-foreground">
                      Block malicious IP addresses
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Adaptive Response</Label>
                    <p className="text-xs text-muted-foreground">
                      Dynamic mitigation based on threat level
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            {/* Good Bot Whitelist */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Good Bot Whitelist
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {goodBotWhitelist.map((bot, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <Switch checked={bot.enabled} />
                        <div>
                          <div className="font-medium text-sm">{bot.name}</div>
                          <div className="text-xs text-muted-foreground font-mono">
                            {bot.pattern}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">
                          {bot.requests.toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          requests
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button size="sm" variant="outline" className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Good Bot
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Rate Limiting Configuration */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Rate Limiting Rules
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Requests per minute (suspicious bots)</Label>
                  <Input type="number" defaultValue="10" className="w-full" />
                </div>
                <div className="space-y-2">
                  <Label>Requests per minute (unknown bots)</Label>
                  <Input type="number" defaultValue="5" className="w-full" />
                </div>
                <div className="space-y-2">
                  <Label>Burst allowance</Label>
                  <Input type="number" defaultValue="20" className="w-full" />
                </div>
                <div className="space-y-2">
                  <Label>Time window (seconds)</Label>
                  <Input type="number" defaultValue="60" className="w-full" />
                </div>
                <Button size="sm" className="w-full">
                  Update Rate Limits
                </Button>
              </CardContent>
            </Card>

            {/* Challenge Configuration */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Challenge Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Challenge Threshold</Label>
                  <Select defaultValue="medium">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low Sensitivity</SelectItem>
                      <SelectItem value="medium">Medium Sensitivity</SelectItem>
                      <SelectItem value="high">High Sensitivity</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Challenge Type</Label>
                  <Select defaultValue="captcha">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="captcha">CAPTCHA</SelectItem>
                      <SelectItem value="javascript">
                        JavaScript Challenge
                      </SelectItem>
                      <SelectItem value="proof-of-work">
                        Proof of Work
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Progressive Challenges</Label>
                    <p className="text-xs text-muted-foreground">
                      Escalate challenge difficulty
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Button size="sm" className="w-full">
                  Update Challenge Settings
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Impact */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Bot Management Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Detection Latency</span>
                    <span className="text-sm font-medium">2.3ms avg</span>
                  </div>
                  <Progress value={15} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">False Positive Rate</span>
                    <span className="text-sm font-medium">0.8%</span>
                  </div>
                  <Progress value={8} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Detection Accuracy</span>
                    <span className="text-sm font-medium">97.3%</span>
                  </div>
                  <Progress value={97.3} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Resource Usage</span>
                    <span className="text-sm font-medium">12% CPU</span>
                  </div>
                  <Progress value={12} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Top Bot Sources */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Top Bot Sources
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { country: "United States", bots: 23450, percentage: 35 },
                    { country: "Germany", bots: 15670, percentage: 23 },
                    { country: "China", bots: 12340, percentage: 18 },
                    { country: "Netherlands", bots: 8900, percentage: 13 },
                    { country: "Singapore", bots: 7230, percentage: 11 },
                  ].map((source, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm">{source.country}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${source.percentage}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium w-12">
                          {source.percentage}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Real-time Bot Activity */}
            <Card className="bg-[#d1d5db59] dark:bg-cardcol-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Real-time Bot Activity Feed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {[
                    {
                      time: "14:32:45",
                      action: "Blocked",
                      bot: "Malicious Scraper",
                      ip: "192.168.1.100",
                      reason: "Aggressive crawling",
                    },
                    {
                      time: "14:32:43",
                      action: "Allowed",
                      bot: "Googlebot",
                      ip: "66.249.66.1",
                      reason: "Whitelisted crawler",
                    },
                    {
                      time: "14:32:41",
                      action: "Rate Limited",
                      bot: "Unknown Bot",
                      ip: "10.0.0.45",
                      reason: "High request rate",
                    },
                    {
                      time: "14:32:38",
                      action: "Challenged",
                      bot: "Suspicious Script",
                      ip: "172.16.0.23",
                      reason: "Unusual behavior",
                    },
                    {
                      time: "14:32:35",
                      action: "Blocked",
                      bot: "DDoS Bot",
                      ip: "203.0.113.0",
                      reason: "Part of botnet",
                    },
                    {
                      time: "14:32:33",
                      action: "Allowed",
                      bot: "Facebook Crawler",
                      ip: "173.252.74.22",
                      reason: "Social media bot",
                    },
                    {
                      time: "14:32:30",
                      action: "Rate Limited",
                      bot: "SEO Tool",
                      ip: "198.51.100.0",
                      reason: "Rapid requests",
                    },
                  ].map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 border rounded text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-muted-foreground">
                          {activity.time}
                        </span>
                        <Badge
                          variant="outline"
                          className={getStatusColor(activity.action)}
                        >
                          {activity.action}
                        </Badge>
                        <span className="font-medium">{activity.bot}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-mono">{activity.ip}</div>
                        <div className="text-muted-foreground">
                          {activity.reason}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="intelligence" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Threat Intelligence Sources */}
            <Card className="bg-[#d1d5db59] dark:bg-cardcol-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  Threat Intelligence Integration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Source</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Confidence</TableHead>
                      <TableHead>Active Threats</TableHead>
                      <TableHead>Blocked IPs</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {threatIntelligence.map((intel, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          {intel.source}
                        </TableCell>
                        <TableCell>{intel.category}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress
                              value={intel.confidence}
                              className="w-16 h-2"
                            />
                            <span className="text-xs">{intel.confidence}%</span>
                          </div>
                        </TableCell>
                        <TableCell>{intel.activeThreats}</TableCell>
                        <TableCell>
                          {intel.blockedIps.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className="text-green-600 bg-green-50 border-green-200"
                          >
                            {intel.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Machine Learning Insights */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  ML Model Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Model Accuracy</span>
                    <span className="text-sm font-medium">97.3%</span>
                  </div>
                  <Progress value={97.3} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Training Data Quality</span>
                    <span className="text-sm font-medium">94.8%</span>
                  </div>
                  <Progress value={94.8} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Model Confidence</span>
                    <span className="text-sm font-medium">91.2%</span>
                  </div>
                  <Progress value={91.2} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Last Updated</span>
                    <span className="text-sm font-medium">2 hours ago</span>
                  </div>
                </div>
                <Button size="sm" className="w-full">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Retrain Model
                </Button>
              </CardContent>
            </Card>

            {/* Intelligence Feeds */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Intelligence Feeds
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Real-time Threat Feeds</Label>
                    <p className="text-xs text-muted-foreground">
                      Live threat intelligence updates
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>IP Reputation Lookup</Label>
                    <p className="text-xs text-muted-foreground">
                      Check IP addresses against known threats
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Botnet Detection</Label>
                    <p className="text-xs text-muted-foreground">
                      Identify coordinated bot attacks
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Behavioral Anomaly Detection</Label>
                    <p className="text-xs text-muted-foreground">
                      Machine learning-based anomaly detection
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Detection Settings */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Detection Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Detection Mode</Label>
                  <Select
                    value={detectionMode}
                    onValueChange={setDetectionMode}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="automatic">Automatic</SelectItem>
                      <SelectItem value="manual">Manual Review</SelectItem>
                      <SelectItem value="learning">Learning Mode</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Sensitivity Level</Label>
                  <Select defaultValue="balanced">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">
                        Low (Fewer false positives)
                      </SelectItem>
                      <SelectItem value="balanced">Balanced</SelectItem>
                      <SelectItem value="high">
                        High (Maximum protection)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Auto-learning</Label>
                    <p className="text-xs text-muted-foreground">
                      Continuously improve detection accuracy
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Update Threat Intelligence</Label>
                    <p className="text-xs text-muted-foreground">
                      Automatic threat feed updates
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            {/* Response Actions */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Response Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Default Action for Malicious Bots</Label>
                  <Select defaultValue="block">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="block">Block</SelectItem>
                      <SelectItem value="challenge">Challenge</SelectItem>
                      <SelectItem value="monitor">Monitor Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Default Action for Suspicious Bots</Label>
                  <Select defaultValue="challenge">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="challenge">Challenge</SelectItem>
                      <SelectItem value="rate-limit">Rate Limit</SelectItem>
                      <SelectItem value="monitor">Monitor Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Escalate Repeated Violations</Label>
                    <p className="text-xs text-muted-foreground">
                      Increase response severity for repeat offenders
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Temporary IP Blocking</Label>
                    <p className="text-xs text-muted-foreground">
                      Automatically block IPs temporarily
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            {/* Monitoring & Alerting */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Monitoring & Alerting
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Real-time Alerts</Label>
                    <p className="text-xs text-muted-foreground">
                      Immediate notifications for threats
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Daily Summary Reports</Label>
                    <p className="text-xs text-muted-foreground">
                      Daily bot activity summaries
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="space-y-2">
                  <Label>Alert Threshold (bots/hour)</Label>
                  <Input type="number" defaultValue="1000" />
                </div>
                <div className="space-y-2">
                  <Label>Notification Method</Label>
                  <Select defaultValue="email">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="slack">Slack</SelectItem>
                      <SelectItem value="webhook">Webhook</SelectItem>
                      <SelectItem value="sms">SMS</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Performance Tuning */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Performance Tuning
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Processing Threads</Label>
                  <Input type="number" defaultValue="4" />
                </div>
                <div className="space-y-2">
                  <Label>Cache Duration (minutes)</Label>
                  <Input type="number" defaultValue="30" />
                </div>
                <div className="space-y-2">
                  <Label>Batch Size</Label>
                  <Input type="number" defaultValue="100" />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enable Caching</Label>
                    <p className="text-xs text-muted-foreground">
                      Cache detection results for performance
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Button size="sm" className="w-full">
                  <Settings className="h-4 w-4 mr-2" />
                  Apply Performance Settings
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Status Alert */}
      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          Bot management system is actively protecting your application. Current
          threat level:{" "}
          <span className="font-medium text-yellow-600">Medium</span>. Last
          model update: 2 hours ago.
        </AlertDescription>
      </Alert>
    </div>
  );
}

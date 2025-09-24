import { useState, useEffect } from "react";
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
  ResponsiveContainer,
} from "recharts";
import {
  Eye,
  Activity,
  AlertTriangle,
  Shield,
  Globe,
  Clock,
  Wifi,
  Zap,
  Target,
  Filter,
  Search,
  RefreshCw,
  Download,
  Play,
  Pause,
  Settings,
  Bell,
  TrendingUp,
  BarChart3,
  Map,
  Users,
  Server,
  Database,
  Lock,
  Unlock,
  Ban,
  CheckCircle,
  XCircle,
  Info,
  AlertCircle,
  ExternalLink,
  Monitor,
} from "lucide-react";

// Mock real-time data
const realTimeEvents = [
  {
    id: "evt_001",
    timestamp: new Date().toISOString(),
    type: "SQL Injection",
    severity: "Critical",
    source: "192.168.1.100",
    target: "/api/users",
    method: "POST",
    status: "Blocked",
    riskScore: 95,
    location: "Russia",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    payload: "' UNION SELECT password FROM users--",
  },
  {
    id: "evt_002",
    timestamp: new Date(Date.now() - 1000).toISOString(),
    type: "XSS Attack",
    severity: "High",
    source: "10.0.0.45",
    target: "/search",
    method: "GET",
    status: "Blocked",
    riskScore: 88,
    location: "China",
    userAgent: "curl/7.68.0",
    payload: "<script>alert('XSS')</script>",
  },
  {
    id: "evt_003",
    timestamp: new Date(Date.now() - 2000).toISOString(),
    type: "Rate Limit",
    severity: "Medium",
    source: "172.16.0.23",
    target: "/api/data",
    method: "GET",
    status: "Rate Limited",
    riskScore: 65,
    location: "Ukraine",
    userAgent: "python-requests/2.28.1",
    payload: "Excessive requests detected",
  },
  {
    id: "evt_004",
    timestamp: new Date(Date.now() - 3000).toISOString(),
    type: "Bot Activity",
    severity: "Low",
    source: "203.0.113.0",
    target: "/robots.txt",
    method: "GET",
    status: "Allowed",
    riskScore: 25,
    location: "Brazil",
    userAgent: "Googlebot/2.1 (+http://www.google.com/bot.html)",
    payload: "Legitimate crawler request",
  },
  {
    id: "evt_005",
    timestamp: new Date(Date.now() - 4000).toISOString(),
    type: "CSRF Attempt",
    severity: "High",
    source: "198.51.100.0",
    target: "/admin/delete",
    method: "POST",
    status: "Blocked",
    riskScore: 92,
    location: "Iran",
    userAgent: "Mozilla/5.0 (compatible; MSIE 9.0; Windows NT 6.1)",
    payload: "Cross-site request forgery detected",
  },
];

const trafficMetrics = {
  totalRequests: 1847293,
  requestsPerSecond: 456,
  blockedRequests: 8947,
  allowedRequests: 1838346,
  avgResponseTime: 245,
  activeSessions: 12847,
  uniqueVisitors: 5642,
  bandwidthUsage: 78.5,
};

const liveChartData = [
  { time: "09:50", requests: 420, attacks: 12, blocked: 10 },
  { time: "09:51", requests: 456, attacks: 15, blocked: 13 },
  { time: "09:52", requests: 398, attacks: 8, blocked: 7 },
  { time: "09:53", requests: 523, attacks: 22, blocked: 19 },
  { time: "09:54", requests: 467, attacks: 11, blocked: 9 },
  { time: "09:55", requests: 512, attacks: 18, blocked: 16 },
];

const threatMap = [
  { country: "Russia", attacks: 1456, lat: 61.524, lng: 105.3188 },
  { country: "China", attacks: 1234, lat: 35.8617, lng: 104.1954 },
  { country: "Ukraine", attacks: 892, lat: 48.3794, lng: 31.1656 },
  { country: "Brazil", attacks: 567, lat: -14.235, lng: -51.9253 },
  { country: "Iran", attacks: 445, lat: 32.4279, lng: 53.688 },
];

const activeThreats = [
  {
    id: "threat_001",
    name: "Coordinated SQL Injection Campaign",
    severity: "Critical",
    sources: 23,
    requests: 1456,
    firstSeen: "2 hours ago",
    status: "Active",
    mitigation: "Auto-blocking active",
  },
  {
    id: "threat_002",
    name: "DDoS Amplification Attack",
    severity: "High",
    sources: 156,
    requests: 45678,
    firstSeen: "30 minutes ago",
    status: "Mitigating",
    mitigation: "Rate limiting applied",
  },
  {
    id: "threat_003",
    name: "Credential Stuffing Campaign",
    severity: "Medium",
    sources: 45,
    requests: 2345,
    firstSeen: "1 hour ago",
    status: "Monitoring",
    mitigation: "Challenge active",
  },
];

export default function LiveMonitor() {
  const [activeTab, setActiveTab] = useState("realtime");
  const [isLiveMode, setIsLiveMode] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState("5");
  const [filterSeverity, setFilterSeverity] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [events, setEvents] = useState(realTimeEvents);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(
      () => {
        setCurrentTime(new Date());
        if (isLiveMode) {
          // Simulate new events
          const newEvent = {
            id: `evt_${Date.now()}`,
            timestamp: new Date().toISOString(),
            type: ["SQL Injection", "XSS Attack", "DDoS", "Bot Activity"][
              Math.floor(Math.random() * 4)
            ],
            severity: ["Critical", "High", "Medium", "Low"][
              Math.floor(Math.random() * 4)
            ],
            source: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
            target: ["/api/users", "/login", "/admin", "/search"][
              Math.floor(Math.random() * 4)
            ],
            method: ["GET", "POST", "PUT", "DELETE"][
              Math.floor(Math.random() * 4)
            ],
            status: ["Blocked", "Allowed", "Rate Limited"][
              Math.floor(Math.random() * 3)
            ],
            riskScore: Math.floor(Math.random() * 100),
            location: ["Russia", "China", "USA", "Brazil", "Iran"][
              Math.floor(Math.random() * 5)
            ],
            userAgent: "Mozilla/5.0...",
            payload: "Sample payload",
          };

          setEvents((prev) => [newEvent, ...prev.slice(0, 49)]); // Keep last 50 events
        }
      },
      parseInt(refreshInterval) * 1000,
    );

    return () => clearInterval(timer);
  }, [isLiveMode, refreshInterval]);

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

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "blocked":
        return "text-red-600 bg-red-50 border-red-200";
      case "allowed":
        return "text-green-600 bg-green-50 border-green-200";
      case "rate limited":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "challenged":
        return "text-blue-600 bg-blue-50 border-blue-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const filteredEvents = events.filter((event) => {
    const matchesSeverity =
      filterSeverity === "all" ||
      event.severity.toLowerCase() === filterSeverity;
    const matchesSearch =
      event.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.source.includes(searchTerm) ||
      event.target.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSeverity && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-black dark:text-white">
            Live Monitor
          </h2>
          <p className="text-sm text-muted-foreground">
            Real-time traffic and security event monitoring with advanced threat
            detection
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge
            variant="outline"
            className={
              isLiveMode
                ? "bg-green-50 text-green-700 border-green-200"
                : "bg-gray-50 text-gray-700 border-gray-200"
            }
          >
            <div
              className={`w-2 h-2 rounded-full mr-2 ${isLiveMode ? "bg-green-500 animate-pulse" : "bg-gray-500"}`}
            ></div>
            {isLiveMode ? "Live" : "Paused"}
          </Badge>
          <span className="text-sm text-muted-foreground">
            {currentTime.toLocaleTimeString()}
          </span>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsLiveMode(!isLiveMode)}
          >
            {isLiveMode ? (
              <Pause className="h-4 w-4 mr-2" />
            ) : (
              <Play className="h-4 w-4 mr-2" />
            )}
            {isLiveMode ? "Pause" : "Resume"}
          </Button>
          <Button size="sm" variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Real-time Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Requests/sec</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {trafficMetrics.requestsPerSecond}
            </div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-green-500" />
              Live traffic rate
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Sessions
            </CardTitle>
            <Users className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {trafficMetrics.activeSessions.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              {trafficMetrics.uniqueVisitors.toLocaleString()} unique visitors
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Time</CardTitle>
            <Clock className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {trafficMetrics.avgResponseTime}ms
            </div>
            <p className="text-xs text-muted-foreground">
              Average response time
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Bandwidth Usage
            </CardTitle>
            <Server className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {trafficMetrics.bandwidthUsage}%
            </div>
            <Progress value={trafficMetrics.bandwidthUsage} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Live Monitoring Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-6"
      >
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="realtime">Real-time Events</TabsTrigger>
          <TabsTrigger value="traffic">Traffic Analysis</TabsTrigger>
          <TabsTrigger value="threats">Active Threats</TabsTrigger>
          <TabsTrigger value="geographic">Geographic View</TabsTrigger>
          <TabsTrigger value="alerts">Alert Center</TabsTrigger>
        </TabsList>

        <TabsContent value="realtime" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search events..."
                  className="pl-8 w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={filterSeverity} onValueChange={setFilterSeverity}>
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
            </div>
            <div className="flex items-center space-x-2">
              <Label htmlFor="refresh-interval" className="text-sm">
                Refresh:
              </Label>
              <Select
                value={refreshInterval}
                onValueChange={setRefreshInterval}
              >
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1s</SelectItem>
                  <SelectItem value="5">5s</SelectItem>
                  <SelectItem value="10">10s</SelectItem>
                  <SelectItem value="30">30s</SelectItem>
                </SelectContent>
              </Select>
              <Button size="sm" variant="outline">
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="h-5 w-5" />
                Live Security Events
                <Badge variant="outline">{filteredEvents.length} events</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {filteredEvents.map((event) => (
                  <div
                    key={event.id}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex flex-col">
                        <div className="text-xs text-muted-foreground">
                          {new Date(event.timestamp).toLocaleTimeString()}
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge
                            className={getSeverityColor(event.severity)}
                            variant="secondary"
                          >
                            {event.severity}
                          </Badge>
                          <span className="font-medium text-sm">
                            {event.type}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col text-sm">
                        <div className="font-mono">{event.source}</div>
                        <div className="text-muted-foreground">
                          {event.location}
                        </div>
                      </div>
                      <div className="flex flex-col text-sm">
                        <div className="font-mono">
                          {event.method} {event.target}
                        </div>
                        <div className="text-muted-foreground">
                          Risk: {event.riskScore}%
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge
                        variant="outline"
                        className={getStatusColor(event.status)}
                      >
                        {event.status}
                      </Badge>
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="traffic" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-[#d1d5db59] dark:bg-cardcol-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Real-time Traffic Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    requests: { label: "Requests", color: "#3b82f6" },
                    attacks: { label: "Attacks", color: "#ef4444" },
                    blocked: { label: "Blocked", color: "#dc2626" },
                  }}
                  className="h-80"
                >
                  <AreaChart data={liveChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Area
                      type="monotone"
                      dataKey="requests"
                      stackId="1"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.6}
                    />
                    <Area
                      type="monotone"
                      dataKey="attacks"
                      stackId="2"
                      stroke="#ef4444"
                      fill="#ef4444"
                      fillOpacity={0.8}
                    />
                    <Area
                      type="monotone"
                      dataKey="blocked"
                      stackId="3"
                      stroke="#dc2626"
                      fill="#dc2626"
                      fillOpacity={0.8}
                    />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Traffic Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Legitimate Traffic</span>
                    <div className="flex items-center gap-2">
                      <Progress value={85.2} className="w-24 h-2" />
                      <span className="text-sm font-medium">85.2%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Bot Traffic</span>
                    <div className="flex items-center gap-2">
                      <Progress value={10.1} className="w-24 h-2" />
                      <span className="text-sm font-medium">10.1%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Malicious Traffic</span>
                    <div className="flex items-center gap-2">
                      <Progress value={4.7} className="w-24 h-2" />
                      <span className="text-sm font-medium">4.7%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Top Countries by Traffic
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {threatMap.map((country, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm">{country.country}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-red-600 h-2 rounded-full"
                            style={{
                              width: `${(country.attacks / 1456) * 100}%`,
                            }}
                          />
                        </div>
                        <span className="text-sm font-medium">
                          {country.attacks}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="threats" className="space-y-6">
          <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Active Threat Campaigns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Threat Name</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Sources</TableHead>
                    <TableHead>Requests</TableHead>
                    <TableHead>First Seen</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Mitigation</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeThreats.map((threat) => (
                    <TableRow key={threat.id}>
                      <TableCell className="font-medium">
                        {threat.name}
                      </TableCell>
                      <TableCell>
                        <Badge className={getSeverityColor(threat.severity)}>
                          {threat.severity}
                        </Badge>
                      </TableCell>
                      <TableCell>{threat.sources}</TableCell>
                      <TableCell>{threat.requests.toLocaleString()}</TableCell>
                      <TableCell>{threat.firstSeen}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className="text-red-600 bg-red-50 border-red-200"
                        >
                          {threat.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">
                        {threat.mitigation}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Ban className="h-3 w-3" />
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

        <TabsContent value="geographic" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-[#d1d5db59] dark:bg-cardcol-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Map className="h-5 w-5" />
                  Global Threat Map
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-100 rounded-lg p-8 text-center h-64 flex items-center justify-center">
                  <div>
                    <Globe className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-600">
                      Interactive threat map visualization
                    </p>
                    <p className="text-sm text-gray-500">
                      Real-time attack origins and patterns
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  High-Risk Regions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {threatMap.map((region, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 border rounded"
                    >
                      <div>
                        <div className="font-medium text-sm">
                          {region.country}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {region.attacks} attacks
                        </div>
                      </div>
                      <Badge className="bg-red-500 text-white">High Risk</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Mitigation Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Auto-blocking Active</span>
                    <Switch checked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Geographic Filtering</span>
                    <Switch checked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Rate Limiting</span>
                    <Switch checked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Challenge Response</span>
                    <Switch />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Active Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      level: "Critical",
                      message: "SQL injection campaign detected",
                      time: "2 minutes ago",
                    },
                    {
                      level: "High",
                      message: "DDoS attack in progress",
                      time: "5 minutes ago",
                    },
                    {
                      level: "Medium",
                      message: "Unusual traffic pattern from Russia",
                      time: "15 minutes ago",
                    },
                    {
                      level: "Low",
                      message: "Bot activity increased",
                      time: "30 minutes ago",
                    },
                  ].map((alert, index) => (
                    <Alert key={index}>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        <div className="flex items-center justify-between">
                          <div>
                            <Badge
                              className={getSeverityColor(alert.level)}
                              variant="secondary"
                            >
                              {alert.level}
                            </Badge>
                            <span className="ml-2">{alert.message}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {alert.time}
                          </span>
                        </div>
                      </AlertDescription>
                    </Alert>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Alert Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Real-time Alerts</Label>
                    <p className="text-xs text-muted-foreground">
                      Immediate threat notifications
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Notifications</Label>
                    <p className="text-xs text-muted-foreground">
                      Send alerts via email
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>SMS Alerts</Label>
                    <p className="text-xs text-muted-foreground">
                      Critical alerts via SMS
                    </p>
                  </div>
                  <Switch />
                </div>
                <div className="space-y-2">
                  <Label>Alert Threshold</Label>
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
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Status Alert */}
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Live monitoring system is active. Processing
          <span className="font-medium">
            {" "}
            {trafficMetrics.requestsPerSecond} requests/sec
          </span>{" "}
          with
          <span className="font-medium">
            {" "}
            {activeThreats.length} active threats
          </span>{" "}
          detected. All monitoring systems operational.
        </AlertDescription>
      </Alert>
    </div>
  );
}

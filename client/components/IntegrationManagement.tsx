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
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Wifi,
  Plus,
  Edit,
  Trash2,
  Download,
  Upload,
  Play,
  Pause,
  Copy,
  Eye,
  EyeOff,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Key,
  FileText,
  Search,
  Filter,
  RotateCcw,
  Save,
  Code,
  TestTube,
  Zap,
  Globe,
  Database,
  Activity,
  BarChart3,
  TrendingUp,
  Info,
  Settings,
  Bell,
  Server,
  Link,
  Shield,
  Webhook,
  ExternalLink,
  RefreshCw,
  Send,
} from "lucide-react";

// Mock data for integrations
const siemIntegrations = [
  {
    id: "splunk_001",
    name: "Splunk Enterprise",
    description: "Security Information and Event Management platform",
    status: "Connected",
    type: "SIEM",
    endpoint: "https://splunk.company.com:8089",
    lastSync: "2 minutes ago",
    eventsCount: 15247,
    enabled: true,
    version: "9.1.2",
    authMethod: "Token",
  },
  {
    id: "azure_sentinel",
    name: "Azure Sentinel",
    description: "Microsoft cloud-native SIEM and SOAR solution",
    status: "Connected",
    type: "SIEM",
    endpoint: "https://portal.azure.com/sentinel",
    lastSync: "5 minutes ago",
    eventsCount: 8934,
    enabled: true,
    version: "Latest",
    authMethod: "OAuth2",
  },
  {
    id: "qradar_001",
    name: "IBM QRadar",
    description: "Security intelligence platform for threat detection",
    status: "Disconnected",
    type: "SIEM",
    endpoint: "https://qradar.company.com",
    lastSync: "2 hours ago",
    eventsCount: 0,
    enabled: false,
    version: "7.5.0",
    authMethod: "API Key",
  },
  {
    id: "elastic_siem",
    name: "Elastic Security",
    description: "Open source security analytics platform",
    status: "Connected",
    type: "SIEM",
    endpoint: "https://elastic.company.com:9200",
    lastSync: "1 minute ago",
    eventsCount: 12456,
    enabled: true,
    version: "8.11.0",
    authMethod: "Certificate",
  },
];

const webhookConfigurations = [
  {
    id: "webhook_001",
    name: "Security Alerts Webhook",
    description: "Real-time security event notifications",
    url: "https://api.company.com/security/alerts",
    events: ["attack_detected", "policy_violated", "threshold_exceeded"],
    method: "POST",
    status: "Active",
    lastTriggered: "5 minutes ago",
    successRate: 98.5,
    totalCalls: 1247,
    enabled: true,
    retryAttempts: 3,
    timeout: 30,
  },
  {
    id: "webhook_002",
    name: "Slack Notifications",
    description: "Send alerts to security team Slack channel",
    url: "https://example.com/demo-webhook",
    events: ["critical_attack", "system_down", "policy_updated"],
    method: "POST",
    status: "Active",
    lastTriggered: "15 minutes ago",
    successRate: 99.2,
    totalCalls: 567,
    enabled: true,
    retryAttempts: 2,
    timeout: 15,
  },
  {
    id: "webhook_003",
    name: "Incident Response API",
    description: "Trigger automated incident response workflows",
    url: "https://ir.company.com/api/incidents",
    events: ["ddos_detected", "data_breach_suspected", "admin_access_anomaly"],
    method: "POST",
    status: "Failed",
    lastTriggered: "1 hour ago",
    successRate: 85.4,
    totalCalls: 234,
    enabled: false,
    retryAttempts: 5,
    timeout: 60,
  },
];

const apiKeys = [
  {
    id: "api_001",
    name: "Dashboard API Key",
    description: "Full access API key for dashboard operations",
    key: "waf_sk_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    permissions: ["read", "write", "admin"],
    createdDate: "2024-01-10",
    lastUsed: "2 minutes ago",
    usageCount: 15247,
    status: "Active",
    expiresAt: "2025-01-10",
    rateLimit: "1000/hour",
  },
  {
    id: "api_002",
    name: "Monitoring Integration",
    description: "Read-only access for monitoring systems",
    key: "waf_sk_monitor_yyyyyyyyyyyyyyyyyyyyyyyy",
    permissions: ["read"],
    createdDate: "2024-01-05",
    lastUsed: "1 hour ago",
    usageCount: 8934,
    status: "Active",
    expiresAt: "2024-07-05",
    rateLimit: "500/hour",
  },
  {
    id: "api_003",
    name: "Backup Service",
    description: "Automated backup and configuration export",
    key: "waf_sk_backup_zzzzzzzzzzzzzzzzzzzzzzzz",
    permissions: ["read", "export"],
    createdDate: "2023-12-15",
    lastUsed: "1 week ago",
    usageCount: 234,
    status: "Expired",
    expiresAt: "2024-01-15",
    rateLimit: "100/hour",
  },
];

const loggingPlatforms = [
  {
    id: "datadog_001",
    name: "Datadog",
    type: "Logging",
    status: "Connected",
    endpoint: "https://api.datadoghq.com",
    logsCount: 45678,
    retention: "30 days",
    enabled: true,
  },
  {
    id: "newrelic_001",
    name: "New Relic",
    type: "Logging",
    status: "Connected",
    endpoint: "https://api.newrelic.com",
    logsCount: 23456,
    retention: "7 days",
    enabled: true,
  },
  {
    id: "logstash_001",
    name: "Logstash",
    type: "Logging",
    status: "Disconnected",
    endpoint: "https://logstash.company.com:5044",
    logsCount: 0,
    retention: "90 days",
    enabled: false,
  },
];

const alertingTools = [
  {
    id: "pagerduty_001",
    name: "PagerDuty",
    type: "Alerting",
    status: "Connected",
    incidents: 23,
    escalationPolicy: "Security Team",
    enabled: true,
  },
  {
    id: "opsgenie_001",
    name: "Opsgenie",
    type: "Alerting",
    status: "Connected",
    incidents: 12,
    escalationPolicy: "WAF Team",
    enabled: true,
  },
];

export default function IntegrationManagement() {
  const [activeTab, setActiveTab] = useState("overview");
  const [showCreateWebhook, setShowCreateWebhook] = useState(false);
  const [showCreateApiKey, setShowCreateApiKey] = useState(false);
  const [showApiKey, setShowApiKey] = useState<{ [key: string]: boolean }>({});
  const [testWebhookMode, setTestWebhookMode] = useState(false);
  const [newWebhook, setNewWebhook] = useState({
    name: "",
    description: "",
    url: "",
    method: "POST",
    events: [] as string[],
    retryAttempts: 3,
    timeout: 30,
  });
  const [newApiKey, setNewApiKey] = useState({
    name: "",
    description: "",
    permissions: [] as string[],
    rateLimit: "1000/hour",
    expiresAt: "",
  });

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "connected":
      case "active":
        return "text-green-600 bg-green-50 border-green-200";
      case "disconnected":
      case "failed":
        return "text-red-600 bg-red-50 border-red-200";
      case "expired":
        return "text-gray-600 bg-gray-50 border-gray-200";
      case "pending":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const toggleApiKeyVisibility = (keyId: string) => {
    setShowApiKey((prev) => ({
      ...prev,
      [keyId]: !prev[keyId],
    }));
  };

  const maskApiKey = (key: string) => {
    return (
      key.substring(0, 12) + "x".repeat(20) + key.substring(key.length - 6)
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-black dark:text-white">
            Integration Management
          </h2>
          <p className="text-sm text-muted-foreground">
            Manage third-party integrations, webhooks, and API access for
            comprehensive security operations
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge
            variant="outline"
            className="bg-blue-50 text-blue-700 border-blue-200"
          >
            <Wifi className="h-4 w-4 mr-1" />
            {
              siemIntegrations.filter((s) => s.status === "Connected").length
            }{" "}
            Connected
          </Badge>
          <Button size="sm" variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Config
          </Button>
          <Button size="sm" variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Sync All
          </Button>
        </div>
      </div>

      {/* Overview Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Integrations
            </CardTitle>
            <Wifi className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-green-500" />
              +2 added this week
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Webhook Calls</CardTitle>
            <Send className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">2,048</div>
            <p className="text-xs text-muted-foreground">Last 24 hours</p>
          </CardContent>
        </Card>

        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">API Requests</CardTitle>
            <Key className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">24,415</div>
            <p className="text-xs text-muted-foreground">Today's usage</p>
          </CardContent>
        </Card>

        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">98.7%</div>
            <Progress value={98.7} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Integration Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-6"
      >
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="siem">SIEM & Logging</TabsTrigger>
          <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
          <TabsTrigger value="api">API Access</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Integration Status */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Integration Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">SIEM Platforms</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">3/4 Connected</span>
                      <Progress value={75} className="w-16 h-2" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Logging Services</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">2/3 Connected</span>
                      <Progress value={66.7} className="w-16 h-2" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Alerting Tools</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">2/2 Connected</span>
                      <Progress value={100} className="w-16 h-2" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Active Webhooks</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">2/3 Active</span>
                      <Progress value={66.7} className="w-16 h-2" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      action: "Webhook Triggered",
                      service: "Slack Notifications",
                      time: "2 minutes ago",
                      status: "Success",
                    },
                    {
                      action: "SIEM Sync",
                      service: "Splunk Enterprise",
                      time: "5 minutes ago",
                      status: "Success",
                    },
                    {
                      action: "API Call",
                      service: "Dashboard API",
                      time: "8 minutes ago",
                      status: "Success",
                    },
                    {
                      action: "Webhook Failed",
                      service: "Incident Response",
                      time: "1 hour ago",
                      status: "Failed",
                    },
                    {
                      action: "Integration Added",
                      service: "Azure Sentinel",
                      time: "2 hours ago",
                      status: "Success",
                    },
                  ].map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 border rounded text-xs"
                    >
                      <div>
                        <div className="font-medium">{activity.action}</div>
                        <div className="text-muted-foreground">
                          {activity.service}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-muted-foreground">
                          {activity.time}
                        </div>
                        <Badge
                          variant="outline"
                          className={getStatusColor(activity.status)}
                        >
                          {activity.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-[#d1d5db59] dark:bg-cardcol-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex-col">
                    <Plus className="h-6 w-6 mb-2" />
                    Add Integration
                  </Button>
                  <Dialog
                    open={showCreateWebhook}
                    onOpenChange={setShowCreateWebhook}
                  >
                    <DialogTrigger asChild>
                      <Button variant="outline" className="h-20 flex-col">
                        <Webhook className="h-6 w-6 mb-2" />
                        Create Webhook
                      </Button>
                    </DialogTrigger>
                  </Dialog>
                  <Dialog
                    open={showCreateApiKey}
                    onOpenChange={setShowCreateApiKey}
                  >
                    <DialogTrigger asChild>
                      <Button variant="outline" className="h-20 flex-col">
                        <Key className="h-6 w-6 mb-2" />
                        Generate API Key
                      </Button>
                    </DialogTrigger>
                  </Dialog>
                  <Button variant="outline" className="h-20 flex-col">
                    <TestTube className="h-6 w-6 mb-2" />
                    Test Connection
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="siem" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">
                SIEM & Logging Platforms
              </h3>
              <p className="text-sm text-muted-foreground">
                Manage connections to security information and event management
                systems
              </p>
            </div>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Platform
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* SIEM Integrations */}
            <Card className="bg-[#d1d5db59] dark:bg-cardcol-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  SIEM Platforms
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Platform</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Sync</TableHead>
                      <TableHead>Events</TableHead>
                      <TableHead>Version</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {siemIntegrations.map((integration) => (
                      <TableRow key={integration.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">
                              {integration.name}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {integration.description}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Badge
                              variant="outline"
                              className={getStatusColor(integration.status)}
                            >
                              {integration.status}
                            </Badge>
                            <Switch checked={integration.enabled} />
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">
                          {integration.lastSync}
                        </TableCell>
                        <TableCell>
                          {integration.eventsCount.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-sm">
                          {integration.version}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button size="sm" variant="outline">
                              <Settings className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <TestTube className="h-3 w-3" />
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

            {/* Logging Platforms */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Logging Platforms
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {loggingPlatforms.map((platform) => (
                    <div
                      key={platform.id}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <Switch checked={platform.enabled} />
                        <div>
                          <div className="font-medium text-sm">
                            {platform.name}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {platform.logsCount.toLocaleString()} logs •{" "}
                            {platform.retention}
                          </div>
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className={getStatusColor(platform.status)}
                      >
                        {platform.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Alerting Tools */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Alerting Tools
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alertingTools.map((tool) => (
                    <div
                      key={tool.id}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <Switch checked={tool.enabled} />
                        <div>
                          <div className="font-medium text-sm">{tool.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {tool.incidents} incidents • {tool.escalationPolicy}
                          </div>
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className={getStatusColor(tool.status)}
                      >
                        {tool.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="webhooks" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Webhook Configuration</h3>
              <p className="text-sm text-muted-foreground">
                Configure automated alerts and actions through webhooks
              </p>
            </div>
            <Dialog
              open={showCreateWebhook}
              onOpenChange={setShowCreateWebhook}
            >
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Webhook
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create New Webhook</DialogTitle>
                  <DialogDescription>
                    Configure a webhook endpoint for automated security alerts
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="webhook-name">Webhook Name</Label>
                      <Input
                        id="webhook-name"
                        placeholder="Security Alerts Webhook"
                        value={newWebhook.name}
                        onChange={(e) =>
                          setNewWebhook({ ...newWebhook, name: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="webhook-method">HTTP Method</Label>
                      <Select
                        value={newWebhook.method}
                        onValueChange={(value) =>
                          setNewWebhook({ ...newWebhook, method: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="POST">POST</SelectItem>
                          <SelectItem value="PUT">PUT</SelectItem>
                          <SelectItem value="PATCH">PATCH</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="webhook-url">Webhook URL</Label>
                    <Input
                      id="webhook-url"
                      placeholder="https://api.company.com/security/alerts"
                      value={newWebhook.url}
                      onChange={(e) =>
                        setNewWebhook({ ...newWebhook, url: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="webhook-description">Description</Label>
                    <Textarea
                      id="webhook-description"
                      placeholder="Describe the purpose of this webhook"
                      value={newWebhook.description}
                      onChange={(e) =>
                        setNewWebhook({
                          ...newWebhook,
                          description: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Trigger Events</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        "attack_detected",
                        "policy_violated",
                        "threshold_exceeded",
                        "ddos_detected",
                        "system_down",
                        "admin_access",
                      ].map((event) => (
                        <div
                          key={event}
                          className="flex items-center space-x-2"
                        >
                          <Checkbox
                            id={event}
                            checked={newWebhook.events.includes(event)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setNewWebhook({
                                  ...newWebhook,
                                  events: [...newWebhook.events, event],
                                });
                              } else {
                                setNewWebhook({
                                  ...newWebhook,
                                  events: newWebhook.events.filter(
                                    (e) => e !== event,
                                  ),
                                });
                              }
                            }}
                          />
                          <Label htmlFor={event} className="text-sm">
                            {event.replace("_", " ")}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="retry-attempts">Retry Attempts</Label>
                      <Input
                        id="retry-attempts"
                        type="number"
                        value={newWebhook.retryAttempts}
                        onChange={(e) =>
                          setNewWebhook({
                            ...newWebhook,
                            retryAttempts: parseInt(e.target.value),
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="timeout">Timeout (seconds)</Label>
                      <Input
                        id="timeout"
                        type="number"
                        value={newWebhook.timeout}
                        onChange={(e) =>
                          setNewWebhook({
                            ...newWebhook,
                            timeout: parseInt(e.target.value),
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setShowCreateWebhook(false)}
                  >
                    Cancel
                  </Button>
                  <Button onClick={() => setTestWebhookMode(true)}>
                    <TestTube className="h-4 w-4 mr-2" />
                    Test Webhook
                  </Button>
                  <Button onClick={() => setShowCreateWebhook(false)}>
                    <Save className="h-4 w-4 mr-2" />
                    Create Webhook
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Webhook Name</TableHead>
                    <TableHead>URL</TableHead>
                    <TableHead>Events</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Success Rate</TableHead>
                    <TableHead>Last Triggered</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {webhookConfigurations.map((webhook) => (
                    <TableRow key={webhook.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{webhook.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {webhook.description}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <code className="text-xs bg-gray-100 p-1 rounded truncate block">
                          {webhook.url}
                        </code>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {webhook.events.slice(0, 2).map((event) => (
                            <Badge
                              key={event}
                              variant="outline"
                              className="text-xs"
                            >
                              {event.replace("_", " ")}
                            </Badge>
                          ))}
                          {webhook.events.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{webhook.events.length - 2} more
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={getStatusColor(webhook.status)}
                          >
                            {webhook.status}
                          </Badge>
                          <Switch checked={webhook.enabled} />
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress
                            value={webhook.successRate}
                            className="w-16 h-2"
                          />
                          <span className="text-xs">
                            {webhook.successRate}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">
                        {webhook.lastTriggered}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button size="sm" variant="outline">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <TestTube className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Copy className="h-3 w-3" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button size="sm" variant="outline">
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Delete Webhook
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete "
                                  {webhook.name}"? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction className="bg-red-600 hover:bg-red-700">
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">API Access Management</h3>
              <p className="text-sm text-muted-foreground">
                Manage API keys and access permissions for external integrations
              </p>
            </div>
            <Dialog open={showCreateApiKey} onOpenChange={setShowCreateApiKey}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Generate API Key
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-xl">
                <DialogHeader>
                  <DialogTitle>Generate New API Key</DialogTitle>
                  <DialogDescription>
                    Create a new API key with specific permissions and usage
                    limits
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="api-name">API Key Name</Label>
                    <Input
                      id="api-name"
                      placeholder="Dashboard Integration"
                      value={newApiKey.name}
                      onChange={(e) =>
                        setNewApiKey({ ...newApiKey, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="api-description">Description</Label>
                    <Textarea
                      id="api-description"
                      placeholder="Describe the purpose of this API key"
                      value={newApiKey.description}
                      onChange={(e) =>
                        setNewApiKey({
                          ...newApiKey,
                          description: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Permissions</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {["read", "write", "admin", "export", "delete"].map(
                        (permission) => (
                          <div
                            key={permission}
                            className="flex items-center space-x-2"
                          >
                            <Checkbox
                              id={permission}
                              checked={newApiKey.permissions.includes(
                                permission,
                              )}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setNewApiKey({
                                    ...newApiKey,
                                    permissions: [
                                      ...newApiKey.permissions,
                                      permission,
                                    ],
                                  });
                                } else {
                                  setNewApiKey({
                                    ...newApiKey,
                                    permissions: newApiKey.permissions.filter(
                                      (p) => p !== permission,
                                    ),
                                  });
                                }
                              }}
                            />
                            <Label
                              htmlFor={permission}
                              className="text-sm capitalize"
                            >
                              {permission}
                            </Label>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="rate-limit">Rate Limit</Label>
                      <Select
                        value={newApiKey.rateLimit}
                        onValueChange={(value) =>
                          setNewApiKey({ ...newApiKey, rateLimit: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="100/hour">100/hour</SelectItem>
                          <SelectItem value="500/hour">500/hour</SelectItem>
                          <SelectItem value="1000/hour">1000/hour</SelectItem>
                          <SelectItem value="5000/hour">5000/hour</SelectItem>
                          <SelectItem value="unlimited">Unlimited</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="expires-at">Expires At</Label>
                      <Input
                        id="expires-at"
                        type="date"
                        value={newApiKey.expiresAt}
                        onChange={(e) =>
                          setNewApiKey({
                            ...newApiKey,
                            expiresAt: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setShowCreateApiKey(false)}
                  >
                    Cancel
                  </Button>
                  <Button onClick={() => setShowCreateApiKey(false)}>
                    <Key className="h-4 w-4 mr-2" />
                    Generate Key
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>API Key Name</TableHead>
                    <TableHead>Key</TableHead>
                    <TableHead>Permissions</TableHead>
                    <TableHead>Usage</TableHead>
                    <TableHead>Rate Limit</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {apiKeys.map((apiKey) => (
                    <TableRow key={apiKey.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{apiKey.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {apiKey.description}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <div className="flex items-center gap-2">
                          <code className="text-xs bg-gray-100 p-1 rounded truncate block">
                            {showApiKey[apiKey.id]
                              ? apiKey.key
                              : maskApiKey(apiKey.key)}
                          </code>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => toggleApiKeyVisibility(apiKey.id)}
                          >
                            {showApiKey[apiKey.id] ? (
                              <EyeOff className="h-3 w-3" />
                            ) : (
                              <Eye className="h-3 w-3" />
                            )}
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {apiKey.permissions.map((permission) => (
                            <Badge
                              key={permission}
                              variant="outline"
                              className="text-xs"
                            >
                              {permission}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{apiKey.usageCount.toLocaleString()} calls</div>
                          <div className="text-xs text-muted-foreground">
                            {apiKey.lastUsed}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">
                        {apiKey.rateLimit}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={getStatusColor(apiKey.status)}
                        >
                          {apiKey.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button size="sm" variant="outline">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Copy className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <RotateCcw className="h-3 w-3" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button size="sm" variant="outline">
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Revoke API Key
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to revoke "{apiKey.name}
                                  "? This will immediately disable access for
                                  all applications using this key.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction className="bg-red-600 hover:bg-red-700">
                                  Revoke Key
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* API Usage Statistics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  API Usage Statistics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Total Requests (24h)</span>
                    <span className="text-sm font-medium">24,415</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Successful Requests</span>
                    <span className="text-sm font-medium text-green-600">
                      24,089 (98.7%)
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Failed Requests</span>
                    <span className="text-sm font-medium text-red-600">
                      326 (1.3%)
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Rate Limited</span>
                    <span className="text-sm font-medium text-yellow-600">
                      89 (0.4%)
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Average Response Time</span>
                    <span className="text-sm font-medium">234ms</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Top API Endpoints
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      endpoint: "/api/v1/security/events",
                      calls: 8945,
                      percentage: 36.6,
                    },
                    {
                      endpoint: "/api/v1/policies",
                      calls: 5234,
                      percentage: 21.4,
                    },
                    {
                      endpoint: "/api/v1/dashboard/metrics",
                      calls: 3456,
                      percentage: 14.2,
                    },
                    {
                      endpoint: "/api/v1/rules",
                      calls: 2789,
                      percentage: 11.4,
                    },
                    {
                      endpoint: "/api/v1/integrations",
                      calls: 1891,
                      percentage: 7.7,
                    },
                  ].map((endpoint, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <code className="text-xs">{endpoint.endpoint}</code>
                        <span>
                          {endpoint.calls.toLocaleString()} (
                          {endpoint.percentage}%)
                        </span>
                      </div>
                      <Progress value={endpoint.percentage} className="h-1" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Global Integration Settings */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Global Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enable Integrations</Label>
                    <p className="text-xs text-muted-foreground">
                      Master switch for all integrations
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Auto-retry Failed Connections</Label>
                    <p className="text-xs text-muted-foreground">
                      Automatically retry failed integration attempts
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Log Integration Events</Label>
                    <p className="text-xs text-muted-foreground">
                      Log all integration activities
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="space-y-2">
                  <Label>Default Timeout (seconds)</Label>
                  <Input type="number" defaultValue="30" />
                </div>
                <div className="space-y-2">
                  <Label>Max Retry Attempts</Label>
                  <Input type="number" defaultValue="3" />
                </div>
              </CardContent>
            </Card>

            {/* Security Settings */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Security Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Require TLS/SSL</Label>
                    <p className="text-xs text-muted-foreground">
                      Enforce encrypted connections
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Validate Certificates</Label>
                    <p className="text-xs text-muted-foreground">
                      Verify SSL certificates
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>IP Whitelist Only</Label>
                    <p className="text-xs text-muted-foreground">
                      Only allow connections from whitelisted IPs
                    </p>
                  </div>
                  <Switch />
                </div>
                <div className="space-y-2">
                  <Label>API Key Rotation (days)</Label>
                  <Select defaultValue="90">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 days</SelectItem>
                      <SelectItem value="60">60 days</SelectItem>
                      <SelectItem value="90">90 days</SelectItem>
                      <SelectItem value="365">1 year</SelectItem>
                      <SelectItem value="never">Never</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Integration Status Alerts</Label>
                    <p className="text-xs text-muted-foreground">
                      Notify when integrations go offline
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>API Key Expiration Warnings</Label>
                    <p className="text-xs text-muted-foreground">
                      Warn before API keys expire
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Webhook Failure Alerts</Label>
                    <p className="text-xs text-muted-foreground">
                      Alert on webhook delivery failures
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="space-y-2">
                  <Label>Alert Email</Label>
                  <Input type="email" placeholder="admin@company.com" />
                </div>
              </CardContent>
            </Card>

            {/* Backup & Recovery */}
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Backup & Recovery
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Auto-backup Configuration</Label>
                    <p className="text-xs text-muted-foreground">
                      Automatically backup integration configs
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="space-y-2">
                  <Label>Backup Frequency</Label>
                  <Select defaultValue="daily">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">Hourly</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Retention Period</Label>
                  <Select defaultValue="30">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7">7 days</SelectItem>
                      <SelectItem value="30">30 days</SelectItem>
                      <SelectItem value="90">90 days</SelectItem>
                      <SelectItem value="365">1 year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Download className="h-4 w-4 mr-2" />
                    Export Config
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Upload className="h-4 w-4 mr-2" />
                    Import Config
                  </Button>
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
          Integration management system is active.
          <span className="font-medium"> 12 integrations</span> connected,
          <span className="font-medium"> 3 API keys</span> active, and
          <span className="font-medium"> 2 webhooks</span> configured. All
          systems operational.
        </AlertDescription>
      </Alert>
    </div>
  );
}

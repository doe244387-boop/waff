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
  Settings,
  Shield,
  Plus,
  Edit,
  Trash2,
  Download,
  Upload,
  Play,
  Pause,
  Copy,
  Eye,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  GitBranch,
  FileText,
  Search,
  Filter,
  RotateCcw,
  Save,
  Code,
  TestTube,
  Zap,
  Target,
  Globe,
  Lock,
  Database,
  Activity,
  BarChart3,
  TrendingUp,
  Info,
} from "lucide-react";

// Mock data for policies and rules
const policyTemplates = [
  {
    id: "owasp_core",
    name: "OWASP Core Rule Set",
    description:
      "Comprehensive protection against common web application attacks",
    rules: 127,
    category: "Standard",
    severity: "High",
    lastUpdated: "2024-01-14",
    enabled: true,
  },
  {
    id: "sql_injection",
    name: "SQL Injection Protection",
    description: "Advanced SQL injection detection and prevention rules",
    rules: 45,
    category: "Database",
    severity: "Critical",
    lastUpdated: "2024-01-12",
    enabled: true,
  },
  {
    id: "xss_protection",
    name: "Cross-Site Scripting (XSS) Protection",
    description: "Comprehensive XSS attack prevention and filtering",
    rules: 32,
    category: "Script",
    severity: "High",
    lastUpdated: "2024-01-10",
    enabled: true,
  },
  {
    id: "ddos_mitigation",
    name: "DDoS Mitigation Rules",
    description: "Rate limiting and traffic shaping for DDoS protection",
    rules: 18,
    category: "Traffic",
    severity: "Medium",
    lastUpdated: "2024-01-08",
    enabled: false,
  },
  {
    id: "custom_api",
    name: "API Security Rules",
    description: "Custom rules for API endpoint protection",
    rules: 23,
    category: "API",
    severity: "High",
    lastUpdated: "2024-01-15",
    enabled: true,
  },
];

const customRules = [
  {
    id: "rule_001",
    name: "Block Suspicious User Agents",
    description: "Block requests from known malicious user agents",
    condition:
      "contains(request.headers.user_agent, 'bot') and not contains(request.headers.user_agent, 'google')",
    action: "block",
    severity: "Medium",
    category: "Custom",
    enabled: true,
    triggered: 234,
    lastTriggered: "2 minutes ago",
    created: "2024-01-10",
    author: "Admin",
  },
  {
    id: "rule_002",
    name: "Rate Limit API Endpoints",
    description: "Limit requests to API endpoints to prevent abuse",
    condition:
      "startswith(request.path, '/api/') and rate(request.remote_addr, 100, '1m')",
    action: "rate_limit",
    severity: "Low",
    category: "API",
    enabled: true,
    triggered: 67,
    lastTriggered: "5 minutes ago",
    created: "2024-01-08",
    author: "Security Team",
  },
  {
    id: "rule_003",
    name: "Geographic Block High-Risk Countries",
    description: "Block traffic from high-risk geographic locations",
    condition: "geo.country in ['CN', 'RU', 'KP']",
    action: "block",
    severity: "High",
    category: "Geographic",
    enabled: false,
    triggered: 1456,
    lastTriggered: "1 hour ago",
    created: "2024-01-05",
    author: "Admin",
  },
  {
    id: "rule_004",
    name: "Admin Panel Protection",
    description: "Extra protection for admin and sensitive areas",
    condition:
      "contains(request.path, 'admin') or contains(request.path, 'wp-admin')",
    action: "challenge",
    severity: "Critical",
    category: "Access Control",
    enabled: true,
    triggered: 89,
    lastTriggered: "15 minutes ago",
    created: "2024-01-12",
    author: "Admin",
  },
];

const policyVersions = [
  {
    version: "v2.3.1",
    date: "2024-01-15",
    status: "Active",
    rules: 245,
    description: "Added new XSS protection rules and updated OWASP core set",
    author: "Security Team",
  },
  {
    version: "v2.3.0",
    date: "2024-01-10",
    status: "Previous",
    rules: 238,
    description: "Enhanced SQL injection detection and added API rate limiting",
    author: "Admin",
  },
  {
    version: "v2.2.9",
    date: "2024-01-05",
    status: "Archived",
    rules: 231,
    description: "Updated geographic blocking rules and bot detection",
    author: "Security Team",
  },
];

const ruleCategories = [
  { name: "All Categories", count: 268, color: "bg-blue-500" },
  { name: "OWASP Core", count: 127, color: "bg-red-500" },
  { name: "SQL Injection", count: 45, color: "bg-orange-500" },
  { name: "XSS Protection", count: 32, color: "bg-yellow-500" },
  { name: "API Security", count: 23, color: "bg-green-500" },
  { name: "DDoS Protection", count: 18, color: "bg-purple-500" },
  { name: "Custom Rules", count: 23, color: "bg-gray-500" },
];

const deploymentStatus = {
  lastDeployment: "2024-01-15 14:32:15",
  status: "Success",
  duration: "2.3s",
  rulesDeployed: 245,
  errors: 0,
  warnings: 2,
};

export default function PolicyManagement() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [searchTerm, setSearchTerm] = useState("");
  const [showCreateRule, setShowCreateRule] = useState(false);
  const [testRuleMode, setTestRuleMode] = useState(false);
  const [newRule, setNewRule] = useState({
    name: "",
    description: "",
    condition: "",
    action: "block",
    severity: "medium",
    category: "custom",
  });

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

  const getActionColor = (action: string) => {
    switch (action.toLowerCase()) {
      case "block":
        return "text-red-600 bg-red-50 border-red-200";
      case "challenge":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "rate_limit":
        return "text-blue-600 bg-blue-50 border-blue-200";
      case "allow":
        return "text-green-600 bg-green-50 border-green-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "text-green-600 bg-green-50 border-green-200";
      case "previous":
        return "text-blue-600 bg-blue-50 border-blue-200";
      case "archived":
        return "text-gray-600 bg-gray-50 border-gray-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const filteredRules = customRules.filter((rule) => {
    const matchesSearch =
      rule.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rule.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All Categories" ||
      rule.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-black dark:text-white">
            Policy Management
          </h2>
          <p className="text-sm text-muted-foreground">
            Create and manage WAF rules and security policies for comprehensive
            protection
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge
            variant="outline"
            className="bg-green-50 text-green-700 border-green-200"
          >
            <Shield className="h-4 w-4 mr-1" />
            {policyTemplates.filter((p) => p.enabled).length} Active Policies
          </Badge>
          <Button size="sm" variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm" variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Import
          </Button>
          <Dialog open={showCreateRule} onOpenChange={setShowCreateRule}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Create Rule
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Security Rule</DialogTitle>
                <DialogDescription>
                  Define a custom security rule to protect your application
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="rule-name">Rule Name</Label>
                    <Input
                      id="rule-name"
                      placeholder="Enter rule name"
                      value={newRule.name}
                      onChange={(e) =>
                        setNewRule({ ...newRule, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="rule-category">Category</Label>
                    <Select
                      value={newRule.category}
                      onValueChange={(value) =>
                        setNewRule({ ...newRule, category: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="custom">Custom</SelectItem>
                        <SelectItem value="api">API Security</SelectItem>
                        <SelectItem value="access">Access Control</SelectItem>
                        <SelectItem value="geographic">Geographic</SelectItem>
                        <SelectItem value="bot">Bot Protection</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rule-description">Description</Label>
                  <Input
                    id="rule-description"
                    placeholder="Describe what this rule does"
                    value={newRule.description}
                    onChange={(e) =>
                      setNewRule({ ...newRule, description: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rule-condition">Rule Condition</Label>
                  <Textarea
                    id="rule-condition"
                    placeholder="request.path contains '/admin' and request.method == 'POST'"
                    className="h-24"
                    value={newRule.condition}
                    onChange={(e) =>
                      setNewRule({ ...newRule, condition: e.target.value })
                    }
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="rule-action">Action</Label>
                    <Select
                      value={newRule.action}
                      onValueChange={(value) =>
                        setNewRule({ ...newRule, action: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="block">Block</SelectItem>
                        <SelectItem value="challenge">Challenge</SelectItem>
                        <SelectItem value="rate_limit">Rate Limit</SelectItem>
                        <SelectItem value="log">Log Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="rule-severity">Severity</Label>
                    <Select
                      value={newRule.severity}
                      onValueChange={(value) =>
                        setNewRule({ ...newRule, severity: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setShowCreateRule(false)}
                >
                  Cancel
                </Button>
                <Button onClick={() => setTestRuleMode(true)}>
                  <TestTube className="h-4 w-4 mr-2" />
                  Test Rule
                </Button>
                <Button onClick={() => setShowCreateRule(false)}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Rule
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Overview Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Rules</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">268</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-green-500" />
              +12 new rules this week
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Policies
            </CardTitle>
            <Shield className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">4</div>
            <p className="text-xs text-muted-foreground">1 policy disabled</p>
          </CardContent>
        </Card>

        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Rule Triggers (24h)
            </CardTitle>
            <Activity className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">8,947</div>
            <p className="text-xs text-muted-foreground">+15% from yesterday</p>
          </CardContent>
        </Card>

        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Policy Effectiveness
            </CardTitle>
            <Target className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">96.8%</div>
            <Progress value={96.8} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Policy Management Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-6"
      >
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="custom">Custom Rules</TabsTrigger>
          <TabsTrigger value="testing">Testing</TabsTrigger>
          <TabsTrigger value="versions">Versions</TabsTrigger>
          <TabsTrigger value="deployment">Deployment</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Rule Categories */}
            <Card className="bg-[#d1d5db59] dark:bg-cardcol-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Rule Distribution by Category
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {ruleCategories.map((category, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">
                          {category.name}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {category.count} rules
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${category.color}`}
                          style={{ width: `${(category.count / 268) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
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
                      action: "Rule Created",
                      rule: "Admin Panel Protection",
                      time: "2 hours ago",
                    },
                    {
                      action: "Policy Updated",
                      rule: "OWASP Core Set",
                      time: "4 hours ago",
                    },
                    {
                      action: "Rule Triggered",
                      rule: "SQL Injection Block",
                      time: "6 hours ago",
                    },
                    {
                      action: "Policy Deployed",
                      rule: "v2.3.1",
                      time: "1 day ago",
                    },
                    {
                      action: "Rule Disabled",
                      rule: "Geographic Block",
                      time: "2 days ago",
                    },
                  ].map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 border rounded text-xs"
                    >
                      <div>
                        <div className="font-medium">{activity.action}</div>
                        <div className="text-muted-foreground">
                          {activity.rule}
                        </div>
                      </div>
                      <div className="text-muted-foreground">
                        {activity.time}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Triggered Rules */}
            <Card className="bg-[#d1d5db59] dark:bg-cardcol-span-1 lg:col-span-3">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Most Triggered Rules (Last 24h)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rule Name</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Triggers</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Success Rate</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      {
                        name: "SQL Injection Detection",
                        category: "Database",
                        triggers: 1456,
                        action: "Block",
                        rate: 98.5,
                        status: "Active",
                      },
                      {
                        name: "XSS Prevention",
                        category: "Script",
                        triggers: 892,
                        action: "Block",
                        rate: 97.2,
                        status: "Active",
                      },
                      {
                        name: "Rate Limiting",
                        category: "API",
                        triggers: 567,
                        action: "Rate Limit",
                        rate: 94.8,
                        status: "Active",
                      },
                      {
                        name: "Admin Protection",
                        category: "Access",
                        triggers: 234,
                        action: "Challenge",
                        rate: 96.1,
                        status: "Active",
                      },
                      {
                        name: "Bot Detection",
                        category: "Bot",
                        triggers: 189,
                        action: "Block",
                        rate: 91.3,
                        status: "Active",
                      },
                    ].map((rule, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          {rule.name}
                        </TableCell>
                        <TableCell>{rule.category}</TableCell>
                        <TableCell>{rule.triggers.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={getActionColor(rule.action)}
                          >
                            {rule.action}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={rule.rate} className="w-16 h-2" />
                            <span className="text-xs">{rule.rate}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className="text-green-600 bg-green-50 border-green-200"
                          >
                            {rule.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Policy Templates</h3>
              <p className="text-sm text-muted-foreground">
                Pre-configured security policies for common protection scenarios
              </p>
            </div>
            <Button size="sm" variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Create Template
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {policyTemplates.map((template) => (
              <Card key={template.id} className="relative">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{template.name}</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge className={getSeverityColor(template.severity)}>
                        {template.severity}
                      </Badge>
                      <Switch checked={template.enabled} />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {template.description}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span>Rules: {template.rules}</span>
                      <span>Category: {template.category}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>Last Updated: {template.lastUpdated}</span>
                      <span
                        className={
                          template.enabled ? "text-green-600" : "text-gray-500"
                        }
                      >
                        {template.enabled ? "Enabled" : "Disabled"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button size="sm" variant="outline">
                        <Copy className="h-4 w-4 mr-1" />
                        Clone
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-1" />
                        Export
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="custom" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Custom Security Rules</h3>
              <p className="text-sm text-muted-foreground">
                User-defined rules for specific protection requirements
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search rules..."
                  className="pl-8 w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select
                value={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ruleCategories.map((category) => (
                    <SelectItem key={category.name} value={category.name}>
                      {category.name} ({category.count})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rule Name</TableHead>
                    <TableHead>Condition</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Triggers</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRules.map((rule) => (
                    <TableRow key={rule.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{rule.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {rule.description}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <code className="text-xs bg-gray-100 p-1 rounded truncate block">
                          {rule.condition}
                        </code>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={getActionColor(rule.action)}
                        >
                          {rule.action.replace("_", " ")}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getSeverityColor(rule.severity)}>
                          {rule.severity}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{rule.triggered.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">
                            {rule.lastTriggered}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Switch checked={rule.enabled} />
                          <span className="text-xs">
                            {rule.enabled ? "Enabled" : "Disabled"}
                          </span>
                        </div>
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
                            <TestTube className="h-3 w-3" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button size="sm" variant="outline">
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Rule</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete "{rule.name}"?
                                  This action cannot be undone.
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

        <TabsContent value="testing" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TestTube className="h-5 w-5" />
                  Rule Testing Environment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Test Request URL</Label>
                  <Input placeholder="https://example.com/api/login" />
                </div>
                <div className="space-y-2">
                  <Label>HTTP Method</Label>
                  <Select defaultValue="GET">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="GET">GET</SelectItem>
                      <SelectItem value="POST">POST</SelectItem>
                      <SelectItem value="PUT">PUT</SelectItem>
                      <SelectItem value="DELETE">DELETE</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Headers</Label>
                  <Textarea
                    placeholder={`User-Agent: Mozilla/5.0...\nContent-Type: application/json\nAuthorization: Bearer token`}
                    className="h-24"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Request Body</Label>
                  <Textarea
                    placeholder={`{"username": "admin", "password": "123456"}`}
                    className="h-16"
                  />
                </div>
                <Button className="w-full">
                  <Play className="h-4 w-4 mr-2" />
                  Run Test
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Test Results
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Alert>
                    <CheckCircle className="h-4 w-4" />
                    <AlertDescription>
                      Test completed successfully. 3 rules matched the request.
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">
                          SQL Injection Detection
                        </span>
                        <Badge className="bg-red-500 text-white">
                          Critical
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground mb-2">
                        Matched: contains(request.body, 'union select')
                      </div>
                      <Badge
                        variant="outline"
                        className="text-red-600 bg-red-50 border-red-200"
                      >
                        Block
                      </Badge>
                    </div>

                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">
                          Rate Limiting
                        </span>
                        <Badge className="bg-yellow-500 text-white">
                          Medium
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground mb-2">
                        Matched: rate(request.remote_addr, 100, '1m')
                      </div>
                      <Badge
                        variant="outline"
                        className="text-yellow-600 bg-yellow-50 border-yellow-200"
                      >
                        Rate Limit
                      </Badge>
                    </div>

                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">
                          Admin Panel Protection
                        </span>
                        <Badge className="bg-orange-500 text-white">High</Badge>
                      </div>
                      <div className="text-xs text-muted-foreground mb-2">
                        Matched: contains(request.path, 'admin')
                      </div>
                      <Badge
                        variant="outline"
                        className="text-blue-600 bg-blue-50 border-blue-200"
                      >
                        Challenge
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#d1d5db59] dark:bg-cardcol-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Test History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Test Time</TableHead>
                      <TableHead>URL</TableHead>
                      <TableHead>Method</TableHead>
                      <TableHead>Rules Matched</TableHead>
                      <TableHead>Final Action</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      {
                        time: "14:32:15",
                        url: "/api/login",
                        method: "POST",
                        matched: 3,
                        action: "Block",
                        status: "Blocked",
                      },
                      {
                        time: "14:28:42",
                        url: "/admin/users",
                        method: "GET",
                        matched: 2,
                        action: "Challenge",
                        status: "Challenged",
                      },
                      {
                        time: "14:25:18",
                        url: "/api/data",
                        method: "GET",
                        matched: 1,
                        action: "Rate Limit",
                        status: "Limited",
                      },
                      {
                        time: "14:22:05",
                        url: "/home",
                        method: "GET",
                        matched: 0,
                        action: "Allow",
                        status: "Allowed",
                      },
                      {
                        time: "14:18:33",
                        url: "/search",
                        method: "POST",
                        matched: 1,
                        action: "Log",
                        status: "Logged",
                      },
                    ].map((test, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-mono text-xs">
                          {test.time}
                        </TableCell>
                        <TableCell className="font-mono text-xs">
                          {test.url}
                        </TableCell>
                        <TableCell>{test.method}</TableCell>
                        <TableCell>{test.matched}</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={getActionColor(test.action)}
                          >
                            {test.action}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={getActionColor(test.status)}
                          >
                            {test.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="versions" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Policy Versions</h3>
              <p className="text-sm text-muted-foreground">
                Track and manage different versions of your security policies
              </p>
            </div>
            <Button size="sm">
              <GitBranch className="h-4 w-4 mr-2" />
              Create Version
            </Button>
          </div>

          <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Version</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Rules</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {policyVersions.map((version, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-mono font-medium">
                        {version.version}
                      </TableCell>
                      <TableCell>{version.date}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={getStatusColor(version.status)}
                        >
                          {version.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{version.rules}</TableCell>
                      <TableCell className="max-w-xs">
                        {version.description}
                      </TableCell>
                      <TableCell>{version.author}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="h-3 w-3" />
                          </Button>
                          {version.status !== "Active" && (
                            <Button size="sm" variant="outline">
                              <RotateCcw className="h-3 w-3" />
                            </Button>
                          )}
                          <Button size="sm" variant="outline">
                            <Copy className="h-3 w-3" />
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

        <TabsContent value="deployment" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GitBranch className="h-5 w-5" />
                  Deployment Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Last Deployment:</span>
                  <span className="text-sm font-mono">
                    {deploymentStatus.lastDeployment}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Status:</span>
                  <Badge className="bg-green-500 text-white">
                    {deploymentStatus.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Duration:</span>
                  <span className="text-sm">{deploymentStatus.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Rules Deployed:</span>
                  <span className="text-sm">
                    {deploymentStatus.rulesDeployed}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Errors:</span>
                  <span className="text-sm text-green-600">
                    {deploymentStatus.errors}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Warnings:</span>
                  <span className="text-sm text-yellow-600">
                    {deploymentStatus.warnings}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Deployment Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Auto-deployment</Label>
                    <p className="text-xs text-muted-foreground">
                      Deploy changes automatically
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Validation</Label>
                    <p className="text-xs text-muted-foreground">
                      Validate rules before deployment
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Rollback on Error</Label>
                    <p className="text-xs text-muted-foreground">
                      Auto-rollback if deployment fails
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="space-y-2">
                  <Label>Deployment Environment</Label>
                  <Select defaultValue="production">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="staging">Staging</SelectItem>
                      <SelectItem value="production">Production</SelectItem>
                      <SelectItem value="development">Development</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#d1d5db59] dark:bg-cardcol-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Deployment History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Version</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Rules</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Deployed By</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      {
                        version: "v2.3.1",
                        date: "2024-01-15 14:32:15",
                        duration: "2.3s",
                        rules: 245,
                        status: "Success",
                        user: "Admin",
                      },
                      {
                        version: "v2.3.0",
                        date: "2024-01-10 09:15:42",
                        duration: "3.1s",
                        rules: 238,
                        status: "Success",
                        user: "Security Team",
                      },
                      {
                        version: "v2.2.9",
                        date: "2024-01-05 16:22:18",
                        duration: "2.8s",
                        rules: 231,
                        status: "Success",
                        user: "Admin",
                      },
                      {
                        version: "v2.2.8",
                        date: "2024-01-01 10:45:33",
                        duration: "4.2s",
                        rules: 225,
                        status: "Failed",
                        user: "Security Team",
                      },
                      {
                        version: "v2.2.7",
                        date: "2023-12-28 13:18:05",
                        duration: "2.1s",
                        rules: 220,
                        status: "Success",
                        user: "Admin",
                      },
                    ].map((deployment, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-mono">
                          {deployment.version}
                        </TableCell>
                        <TableCell className="font-mono text-xs">
                          {deployment.date}
                        </TableCell>
                        <TableCell>{deployment.duration}</TableCell>
                        <TableCell>{deployment.rules}</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={
                              deployment.status === "Success"
                                ? "text-green-600 bg-green-50 border-green-200"
                                : "text-red-600 bg-red-50 border-red-200"
                            }
                          >
                            {deployment.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{deployment.user}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button size="sm" variant="outline">
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <RotateCcw className="h-3 w-3" />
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

          <div className="flex items-center justify-center space-x-4">
            <Button size="lg" variant="outline">
              <Pause className="h-4 w-4 mr-2" />
              Rollback to Previous
            </Button>
            <Button size="lg">
              <Play className="h-4 w-4 mr-2" />
              Deploy Current Version
            </Button>
          </div>
        </TabsContent>
      </Tabs>

      {/* Status Alert */}
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Policy management system is active. Current version:{" "}
          <span className="font-medium">v2.3.1</span> with
          <span className="font-medium"> 245 rules</span> deployed. Last
          validation: <span className="font-medium">Passed</span>.
        </AlertDescription>
      </Alert>
    </div>
  );
}

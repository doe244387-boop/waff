import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Shield,
  Lock,
  Bell,
  Globe,
  Server,
  Database,
  FileWarning,
  Key,
  Mail,
  Slack,
  AlertCircle,
  Save,
  RotateCcw,
} from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-black dark:text-white">
            WAF Settings
          </h2>
          <p className="text-sm text-muted-foreground">
            Configure your Web Application Firewall security policies and
            preferences
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset to Defaults
          </Button>
          <Button size="sm">
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General Settings */}
        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              General Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Enable WAF Protection</Label>
                <p className="text-xs text-muted-foreground">
                  Master switch for all WAF protection
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Protection Mode</Label>
                <p className="text-xs text-muted-foreground">
                  Current operational mode
                </p>
              </div>
              <Select defaultValue="prevention">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="prevention">Prevention</SelectItem>
                  <SelectItem value="detection">Detection</SelectItem>
                  <SelectItem value="monitoring">Monitoring</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Detailed Logging</Label>
                <p className="text-xs text-muted-foreground">
                  Log all security events
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Debug Mode</Label>
                <p className="text-xs text-muted-foreground">
                  Enhanced logging for troubleshooting
                </p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Security Rules */}
        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileWarning className="h-5 w-5" />
              Security Rules
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>SQL Injection Protection</Label>
                <p className="text-xs text-muted-foreground">
                  OWASP Core Rule Set
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Cross-Site Scripting (XSS)</Label>
                <p className="text-xs text-muted-foreground">
                  Script injection prevention
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>CSRF Protection</Label>
                <p className="text-xs text-muted-foreground">
                  Cross-site request forgery
                </p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>File Upload Protection</Label>
                <p className="text-xs text-muted-foreground">
                  Malicious file detection
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Path Traversal Protection</Label>
                <p className="text-xs text-muted-foreground">
                  Directory access prevention
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Access Control */}
        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Access Control
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>IP Whitelist</Label>
              <div className="flex space-x-2">
                <Input placeholder="192.168.1.0/24" className="flex-1" />
                <Button size="sm">Add</Button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Active Whitelisted IPs</span>
                <Badge variant="outline">2 Active</Badge>
              </div>
            </div>
            <div className="space-y-2">
              <Label>IP Blacklist</Label>
              <div className="flex space-x-2">
                <Input placeholder="10.0.0.1" className="flex-1" />
                <Button size="sm" variant="destructive">
                  Block
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Blocked IPs</span>
                <Badge variant="destructive">5 Blocked</Badge>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Geographic Blocking</Label>
                <p className="text-xs text-muted-foreground">
                  Block traffic by country
                </p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* DDoS Protection */}
        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="h-5 w-5" />
              DDoS Protection
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Rate Limiting (req/sec)</Label>
              <div className="flex space-x-2">
                <Input defaultValue="1000" type="number" className="flex-1" />
                <Badge variant="outline">Current: 1000</Badge>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Connection Limit</Label>
              <div className="flex space-x-2">
                <Input defaultValue="500" type="number" className="flex-1" />
                <Badge variant="outline">Current: 500</Badge>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Burst Control</Label>
              <div className="flex space-x-2">
                <Input defaultValue="200" type="number" className="flex-1" />
                <Badge variant="outline">Current: 200</Badge>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto-Mitigation</Label>
                <p className="text-xs text-muted-foreground">
                  Automatic threat response
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Alerts & Notifications */}
        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Alerts & Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <Label>Email Alerts</Label>
                </div>
                <Switch defaultChecked />
              </div>
              <Input placeholder="admin@company.com" className="text-sm" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Slack className="h-4 w-4" />
                  <Label>Slack Notifications</Label>
                </div>
                <Switch />
              </div>
              <Input placeholder="Webhook URL" className="text-sm" disabled />
            </div>
            <div className="space-y-2">
              <Label>Alert Severity Level</Label>
              <Select defaultValue="critical">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Severities</SelectItem>
                  <SelectItem value="high">High & Critical</SelectItem>
                  <SelectItem value="critical">Critical Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Logging Configuration */}
        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Logging Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Log Retention Period</Label>
              <Select defaultValue="30">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">7 Days</SelectItem>
                  <SelectItem value="30">30 Days</SelectItem>
                  <SelectItem value="90">90 Days</SelectItem>
                  <SelectItem value="365">1 Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Export Formats</Label>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">JSON</Badge>
                <Badge variant="outline">CSV</Badge>
                <Badge variant="outline">SYSLOG</Badge>
              </div>
            </div>
            <div className="space-y-2">
              <Label>SIEM Integration</Label>
              <Select defaultValue="none">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="splunk">Splunk</SelectItem>
                  <SelectItem value="azure">Azure Sentinel</SelectItem>
                  <SelectItem value="qradar">IBM QRadar</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* SSL/TLS Configuration */}
        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              SSL/TLS Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Enforce HTTPS</Label>
                <p className="text-xs text-muted-foreground">
                  Require secure connections
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>HTTP to HTTPS Redirect</Label>
                <p className="text-xs text-muted-foreground">
                  Automatic redirect
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="space-y-2">
              <Label>Allowed TLS Versions</Label>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">TLS 1.2</Badge>
                <Badge variant="outline">TLS 1.3</Badge>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>HSTS (HTTP Strict Transport Security)</Label>
                <p className="text-xs text-muted-foreground">
                  Force HTTPS in browsers
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Advanced Settings */}
        <Card className="bg-[#d1d5db59] dark:bg-cardbg-[#d1d5db59] dark:bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="h-5 w-5" />
              Advanced Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Bypass Endpoints</Label>
              <div className="flex space-x-2">
                <Input placeholder="/api/health" className="flex-1" />
                <Button size="sm" variant="outline">
                  Add
                </Button>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline">/healthcheck</Badge>
                <Badge variant="outline">/metrics</Badge>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Cookie Protection</Label>
                <p className="text-xs text-muted-foreground">
                  Secure cookie attributes
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Session Protection</Label>
                <p className="text-xs text-muted-foreground">
                  Session hijacking prevention
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="space-y-2">
              <Label>Security Headers</Label>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">CSP</Badge>
                <Badge variant="outline">HSTS</Badge>
                <Badge variant="outline">X-Frame-Options</Badge>
                <Badge variant="outline">X-Content-Type-Options</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Status Alert */}
      <Card className="bg-[#d1d5db59] dark:bg-cardborder-yellow-200 bg-yellow-50">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium text-yellow-800">
                Configuration Changes Pending
              </p>
              <p className="text-sm text-yellow-700">
                Remember to save your changes and restart the WAF service for
                the new settings to take effect.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

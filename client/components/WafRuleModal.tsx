import { useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Download, Eye } from "lucide-react";

export type TopIp = { ip: string; count: number };
export type TopCountry = { country: string; count: number };

export type WafRuleDetails = {
  RULE_NAME: string;
  CATEGORY: string;
  STATUS: "Enabled" | "Disabled";
  TOTAL_TRIGGERS: number;
  LAST_TRIGGER: string; // ISO timestamp
  TOP_IPS: TopIp[];
  TOP_COUNTRIES: TopCountry[];
  DESCRIPTION: string;
  ACTION_TAKEN: "Block" | "Alert" | "Monitor" | "Log";
  VIEW_LOGS: boolean;
  TOGGLE_RULE: boolean;
  ADJUST_SENSITIVITY: "Low" | "Medium" | "High";
};

export function WafRuleModal({
  open,
  onOpenChange,
  data,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: WafRuleDetails;
  onSave?: (updated: WafRuleDetails) => void;
}) {
  const [viewLogs, setViewLogs] = useState<boolean>(data.VIEW_LOGS);
  const [enabled, setEnabled] = useState<boolean>(data.TOGGLE_RULE);
  const [sensitivity, setSensitivity] = useState<WafRuleDetails["ADJUST_SENSITIVITY"]>(
    data.ADJUST_SENSITIVITY,
  );

  const jsonObject = useMemo<WafRuleDetails>(
    () => ({
      ...data,
      VIEW_LOGS: viewLogs,
      TOGGLE_RULE: enabled,
      ADJUST_SENSITIVITY: sensitivity,
    }),
    [data, viewLogs, enabled, sensitivity],
  );

  function download(filename: string, content: string, type: string) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function toCsv(): string {
    const headers = [
      "RULE_NAME",
      "CATEGORY",
      "STATUS",
      "TOTAL_TRIGGERS",
      "LAST_TRIGGER",
      "ACTION_TAKEN",
      "ADJUST_SENSITIVITY",
    ];
    const row = [
      jsonObject.RULE_NAME,
      jsonObject.CATEGORY,
      jsonObject.STATUS,
      String(jsonObject.TOTAL_TRIGGERS),
      jsonObject.LAST_TRIGGER,
      jsonObject.ACTION_TAKEN,
      jsonObject.ADJUST_SENSITIVITY,
    ];
    const topIps = ["ip", "count"].join("|") + "::" +
      jsonObject.TOP_IPS.map((t) => `${t.ip}|${t.count}`).join(";");
    const topCountries = ["country", "count"].join("|") + "::" +
      jsonObject.TOP_COUNTRIES.map((t) => `${t.country}|${t.count}`).join(";");
    const safeDesc = (jsonObject.DESCRIPTION || "").replaceAll("\n", " ").replaceAll(",",
      " ",
    );
    const base = `${headers.join(",")},TOP_IPS,TOP_COUNTRIES,DESCRIPTION`;
    const values = `${row.map((v) => `"${String(v)}"`).join(",")},"${topIps}","${topCountries}","${safeDesc}"`;
    return `${base}\n${values}`;
  }

  function exportJson() {
    download(
      `${jsonObject.RULE_NAME.replaceAll(" ", "_")}.json`,
      JSON.stringify(jsonObject, null, 2),
      "application/json",
    );
  }
  function exportCsv() {
    download(
      `${jsonObject.RULE_NAME.replaceAll(" ", "_")}.csv`,
      toCsv(),
      "text/csv;charset=utf-8;",
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>      
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span>{jsonObject.RULE_NAME}</span>
            <Badge variant="outline">{jsonObject.CATEGORY}</Badge>
            <Badge className={jsonObject.STATUS === "Enabled" ? "bg-green-600" : "bg-slate-500"}>
              {jsonObject.STATUS}
            </Badge>
          </DialogTitle>
          <DialogDescription>WAF Rule & Signature</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Rule Overview */}
          <section>
            <h4 className="text-sm font-semibold mb-2">Rule Overview</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
              <Card className="border">
                <CardContent className="p-3">
                  <div className="text-muted-foreground text-xs">RULE NAME</div>
                  <div className="font-medium">{jsonObject.RULE_NAME}</div>
                </CardContent>
              </Card>
              <Card className="border">
                <CardContent className="p-3">
                  <div className="text-muted-foreground text-xs">CATEGORY</div>
                  <div className="font-medium">{jsonObject.CATEGORY}</div>
                </CardContent>
              </Card>
              <Card className="border">
                <CardContent className="p-3">
                  <div className="text-muted-foreground text-xs">STATUS</div>
                  <div className="font-medium">{jsonObject.STATUS}</div>
                </CardContent>
              </Card>
            </div>
          </section>

          <Separator />

          {/* Status & Metrics */}
          <section>
            <h4 className="text-sm font-semibold mb-2">Status & Metrics</h4>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <Card>
                <CardContent className="p-3">
                  <div className="text-xs text-muted-foreground">TOTAL TRIGGERS</div>
                  <div className="text-xl font-semibold">{jsonObject.TOTAL_TRIGGERS}</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-3">
                  <div className="text-xs text-muted-foreground">LAST TRIGGER</div>
                  <div className="text-xs font-mono">{jsonObject.LAST_TRIGGER}</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-3 space-y-1">
                  <div className="text-xs text-muted-foreground">TOP IPS</div>
                  <ul className="text-xs space-y-1">
                    {jsonObject.TOP_IPS.slice(0, 5).map((t) => (
                      <li key={t.ip} className="flex justify-between">
                        <span className="font-mono">{t.ip}</span>
                        <span className="text-muted-foreground">{t.count}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-3 space-y-1">
                  <div className="text-xs text-muted-foreground">TOP COUNTRIES</div>
                  <ul className="text-xs space-y-1">
                    {jsonObject.TOP_COUNTRIES.slice(0, 5).map((t) => (
                      <li key={t.country} className="flex justify-between">
                        <span>{t.country}</span>
                        <span className="text-muted-foreground">{t.count}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          <Separator />

          {/* Rule Details */}
          <section>
            <h4 className="text-sm font-semibold mb-2">Rule Details</h4>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">{jsonObject.DESCRIPTION}</p>
              <div>
                <Badge className="bg-blue-600">Action: {jsonObject.ACTION_TAKEN}</Badge>
              </div>
            </div>
          </section>

          <Separator />

          {/* Remediation */}
          <section>
            <h4 className="text-sm font-semibold mb-2">Recommended Remediation</h4>
            <ol className="list-decimal pl-5 text-sm space-y-1">
              <li>Rate-limit or temporarily block top offending IPs; escalate persistent sources.</li>
              <li>Audit false positives; add narrow allowlists for known safe paths/params; keep sensitivity balanced.</li>
              <li>Harden affected endpoints with prepared statements and strict server-side validation.</li>
            </ol>
          </section>

          <Separator />

          {/* Controls */}
          <section>
            <h4 className="text-sm font-semibold mb-2">Controls</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <Card>
                <CardContent className="p-3 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">View Logs</div>
                      <div className="text-xs text-muted-foreground">Open related logs in the Logs section</div>
                    </div>
                    <Switch checked={viewLogs} onCheckedChange={setViewLogs} aria-label="View Logs" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Enable Rule</div>
                      <div className="text-xs text-muted-foreground">Toggle rule enforcement on/off</div>
                    </div>
                    <Switch checked={enabled} onCheckedChange={setEnabled} aria-label="Enable Rule" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-3 space-y-3">
                  <div>
                    <div className="font-medium mb-1">Sensitivity</div>
                    <Select value={sensitivity} onValueChange={(v) => setSensitivity(v as any)}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={exportCsv}>
                      <Download className="h-4 w-4 mr-1" /> CSV
                    </Button>
                    <Button size="sm" variant="outline" onClick={exportJson}>
                      <Download className="h-4 w-4 mr-1" /> JSON
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        </div>

        <DialogFooter className="mt-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Close</Button>
          <Button
            onClick={() => {
              onSave?.(jsonObject);
              onOpenChange(false);
              if (viewLogs) {
                const el = document.querySelector('[data-section="logs"]');
                if (el) (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default WafRuleModal;

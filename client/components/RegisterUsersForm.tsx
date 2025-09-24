import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type RegisterUser = {
  staff_id: string;
  name: string;
  user_group: string;
  email: string;
  phone_number: string;
  password: string;
  is_active: boolean;
  user_id: string;
};

export default function RegisterUsersForm({
  onSuccess,
}: {
  onSuccess?: (user: RegisterUser, response?: any) => void;
}) {
  const [staff_id, setStaffId] = useState("");
  const [name, setName] = useState("");
  const [user_group, setUserGroup] = useState("");
  const [email, setEmail] = useState("");
  const [phone_number, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [user_id, setUserId] = useState("");
  const [is_active, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    setLoading(true);
    try {
      const body = [
        {
          staff_id,
          name,
          user_group,
          email,
          phone_number,
          password,
          is_active,
          user_id,
        },
      ];

      const res = await fetch(`/api/proxy/plx/waf/register-users`, {
        method: "POST",
        headers: {
          accept: "*/*",
          "x-api-key": "iCeCream",
          "x-api-secret": "sTrawBerry",
          "x-forwarded-for": "10.1.0.151",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const contentType = res.headers.get("content-type") || "";
      let data: any = null;
      if (contentType.includes("application/json")) {
        data = await res.json().catch(() => null);
      } else {
        data = await res.text().catch(() => null);
      }
      if (!res.ok) {
        throw new Error(typeof data === "string" ? data : JSON.stringify(data));
      }

      const successMsg =
        data == null || data === ""
          ? "Registered successfully"
          : typeof data === "string"
            ? data
            : JSON.stringify(data);
      setMessage(successMsg);
      onSuccess?.(body[0] as RegisterUser, data);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("users:changed"));
      }
      setStaffId("");
      setUserId("");
      setName("");
      setUserGroup("");
      setEmail("");
      setPhoneNumber("");
      setPassword("");
      setIsActive(true);
    } catch (err: any) {
      setError(err?.message || "Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="staff_id">Staff ID</Label>
          <Input
            id="staff_id"
            value={staff_id}
            onChange={(e) => setStaffId(e.target.value)}
            placeholder="e.g. ST1234"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="user_id">User ID</Label>
          <Input
            id="user_id"
            value={user_id}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="e.g. u-ken"
            required
          />
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="user_group">User Group</Label>
          <Input
            id="user_group"
            value={user_group}
            onChange={(e) => setUserGroup(e.target.value)}
            placeholder="e.g. admin"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone_number">Phone Number</Label>
          <Input
            id="phone_number"
            value={phone_number}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="e.g. +15551234567"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>
        <div className="flex items-center gap-2 md:col-span-2">
          <input
            id="is_active"
            type="checkbox"
            className="h-4 w-4"
            checked={is_active}
            onChange={(e) => setIsActive(e.target.checked)}
          />
          <Label htmlFor="is_active">Active</Label>
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </Button>

      {message && (
        <div className="rounded-md border border-green-200 bg-green-50 text-green-800 p-3 text-sm break-words">
          {message}
        </div>
      )}
      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 text-red-800 p-3 text-sm break-words">
          {error}
        </div>
      )}
    </form>
  );
}

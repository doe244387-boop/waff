import { useEffect, useState, useCallback } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type UserRecord = {
  staff_id: string;
  user_id: string;
  name: string;
  user_group?: string;
  email?: string;
  phone_number?: string;
  is_active?: boolean;
};

export default function UserList() {
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/proxy/plx/waf/get-users`, {
        method: "GET",
        headers: {
          accept: "*/*",
          "x-api-key": "iCeCream",
          "x-api-secret": "sTrawBerry",
          "x-forwarded-for": "10.1.0.151",
          "Content-Type": "application/json",
        },
      });
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || `Error ${res.status}`);
      }
      const data = await res.json();
      const list: UserRecord[] = Array.isArray(data)
        ? data
        : Array.isArray(data?.users)
          ? data.users
          : [];
      setUsers(list);
    } catch (e: any) {
      setError(e?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
    const onChange = () => loadUsers();
    window.addEventListener("users:changed", onChange);
    return () => window.removeEventListener("users:changed", onChange);
  }, [loadUsers]);

  const filtered = users.filter((u) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return [u.user_id, u.staff_id, u.name, u.email, u.user_group]
      .filter(Boolean)
      .some((v) => String(v).toLowerCase().includes(q));
  });

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter search text here..."
          className="w-56 md:w-72 lg:w-80 h-9 rounded-md border px-3 text-sm bg-white/70 dark:bg-slate-900/60"
        />
        <button
          type="button"
          onClick={() => setQuery(query.trim())}
          className="inline-flex items-center justify-center rounded-md bg-slate-800 text-white text-sm px-3 h-9 dark:bg-slate-200 dark:text-slate-900"
        >
          Search
        </button>
      </div>

      {loading && (
        <div className="text-sm text-muted-foreground">Loading users...</div>
      )}
      {error && (
        <div className="text-sm text-red-600">Something went wrong.</div>
      )}

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">#</TableHead>
              <TableHead>USER ID</TableHead>
              <TableHead>STAFF ID</TableHead>
              <TableHead>USERNAME</TableHead>
              <TableHead>EMAIL ADDRESS</TableHead>
              <TableHead>USER GROUP</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center text-sm text-muted-foreground"
                >
                  No users found.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((u, idx) => (
                <TableRow key={`${u.user_id}-${idx}`}>
                  <TableCell>{idx + 1}</TableCell>
                  <TableCell>{u.user_id}</TableCell>
                  <TableCell>{u.staff_id}</TableCell>
                  <TableCell className="uppercase">{u.name}</TableCell>
                  <TableCell>{u.email ?? ""}</TableCell>
                  <TableCell className="uppercase">
                    {u.user_group ?? ""}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

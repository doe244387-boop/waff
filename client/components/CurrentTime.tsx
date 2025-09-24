import { useEffect, useState } from "react";

export default function CurrentTime() {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return <span className="text-sm text-muted-foreground">{now.toLocaleTimeString()}</span>;
}

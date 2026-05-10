export type Route = {
  id: string;
  prefix: string;
  upstream: string;
  methods: string[];
  middleware: string[];
  enabled: boolean;
};

export type Upstream = {
  name: string;
  url: string;
  health: "healthy" | "degraded" | "down";
  latencyMs: number;
};

export type ApiKey = {
  label: string;
  prefix: string;
  limit: number;
  used: number;
  status: "active" | "limited" | "disabled";
};

export type RequestLog = {
  id: string;
  route: string;
  consumer: string;
  status: number;
  latencyMs: number;
  timestamp: string;
};

export const routes: Route[] = [
  { id: "r-1", prefix: "/api/auth", upstream: "auth-service", methods: ["GET", "POST"], middleware: ["jwt", "ratelimit", "log"], enabled: true },
  { id: "r-2", prefix: "/api/billing", upstream: "billing-service", methods: ["GET", "POST"], middleware: ["apikey", "ratelimit", "log"], enabled: true },
  { id: "r-3", prefix: "/api/search", upstream: "search-service", methods: ["GET"], middleware: ["apikey", "cache", "log"], enabled: true },
  { id: "r-4", prefix: "/api/admin", upstream: "admin-service", methods: ["GET", "POST", "DELETE"], middleware: ["jwt", "rbac", "log"], enabled: false }
];

export const upstreams: Upstream[] = [
  { name: "auth-service", url: "http://auth:8080", health: "healthy", latencyMs: 18 },
  { name: "billing-service", url: "http://billing:8080", health: "degraded", latencyMs: 144 },
  { name: "search-service", url: "http://search:8080", health: "healthy", latencyMs: 31 },
  { name: "admin-service", url: "http://admin:8080", health: "down", latencyMs: 0 }
];

export const apiKeys: ApiKey[] = [
  { label: "Web dashboard", prefix: "fg_live_91a", limit: 10000, used: 6420, status: "active" },
  { label: "Mobile app", prefix: "fg_live_72c", limit: 5000, used: 4920, status: "limited" },
  { label: "Partner sync", prefix: "fg_test_10f", limit: 2000, used: 630, status: "active" }
];

export const logs: RequestLog[] = [
  { id: "l-1", route: "/api/billing", consumer: "Web dashboard", status: 502, latencyMs: 411, timestamp: "20:31:02" },
  { id: "l-2", route: "/api/auth", consumer: "Mobile app", status: 200, latencyMs: 22, timestamp: "20:31:01" },
  { id: "l-3", route: "/api/search", consumer: "Partner sync", status: 200, latencyMs: 38, timestamp: "20:30:59" },
  { id: "l-4", route: "/api/billing", consumer: "Web dashboard", status: 429, latencyMs: 9, timestamp: "20:30:56" },
  { id: "l-5", route: "/api/auth", consumer: "Web dashboard", status: 200, latencyMs: 19, timestamp: "20:30:52" }
];

export function averageLatency() {
  return Math.round(logs.reduce((sum, log) => sum + log.latencyMs, 0) / logs.length);
}

export function errorRate() {
  return Math.round((logs.filter((log) => log.status >= 400).length / logs.length) * 100);
}

export function enabledRoutes() {
  return routes.filter((route) => route.enabled).length;
}

export function rateLimitPercent(key: ApiKey) {
  return Math.round((key.used / key.limit) * 100);
}


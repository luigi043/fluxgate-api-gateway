import { apiKeys, averageLatency, enabledRoutes, errorRate, logs, rateLimitPercent, routes, upstreams } from "@/lib/gateway-data";

function healthTone(health: string) {
  if (health === "healthy") return "text-mint bg-emerald-50";
  if (health === "degraded") return "text-amberline bg-orange-50";
  return "text-danger bg-rose-50";
}

export default function Page() {
  return (
    <main className="min-h-screen px-5 py-6 lg:px-8">
      <section className="mx-auto grid max-w-7xl gap-5">
        <header className="rounded-lg border border-line bg-panel p-6 shadow-soft">
          <h1 className="text-3xl font-semibold tracking-normal">FluxGate</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Manage gateway routes, API keys, rate limits, upstream health, and request analytics.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-4">
          <Metric label="Enabled routes" value={`${enabledRoutes()}/${routes.length}`} detail="Dynamic route config" />
          <Metric label="Avg latency" value={`${averageLatency()}ms`} detail="Recent request log" />
          <Metric label="Error rate" value={`${errorRate()}%`} detail="4xx and 5xx responses" />
          <Metric label="API keys" value={apiKeys.length} detail="Active consumers" />
        </section>

        <section className="grid gap-5 lg:grid-cols-[1fr_360px]">
          <div className="grid gap-5">
            <article className="overflow-hidden rounded-lg border border-line bg-panel shadow-soft">
              <div className="border-b border-line p-5">
                <h2 className="text-xl font-semibold">Route Config</h2>
                <p className="mt-1 text-sm text-muted">Mock gateway routing table.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                  <thead className="bg-canvas text-muted">
                    <tr>
                      <th className="px-4 py-3 font-medium">Prefix</th>
                      <th className="px-4 py-3 font-medium">Upstream</th>
                      <th className="px-4 py-3 font-medium">Methods</th>
                      <th className="px-4 py-3 font-medium">Middleware</th>
                      <th className="px-4 py-3 font-medium">State</th>
                    </tr>
                  </thead>
                  <tbody>
                    {routes.map((route) => (
                      <tr className="border-t border-line" key={route.id}>
                        <td className="px-4 py-3 font-mono text-xs">{route.prefix}</td>
                        <td className="px-4 py-3">{route.upstream}</td>
                        <td className="px-4 py-3 text-muted">{route.methods.join(", ")}</td>
                        <td className="px-4 py-3 text-muted">{route.middleware.join(" -> ")}</td>
                        <td className="px-4 py-3">
                          <span className={`rounded-full px-2 py-1 text-xs ${route.enabled ? "bg-emerald-50 text-mint" : "bg-slate-100 text-muted"}`}>
                            {route.enabled ? "enabled" : "disabled"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="rounded-lg border border-line bg-panel p-5 shadow-soft">
              <h2 className="text-xl font-semibold">Request Log</h2>
              <div className="mt-4 grid gap-3">
                {logs.map((log) => (
                  <div className="grid gap-2 rounded-md border border-line bg-white p-3 text-sm md:grid-cols-[110px_1fr_130px_90px]" key={log.id}>
                    <span className="font-mono text-xs text-muted">{log.timestamp}</span>
                    <span>{log.route} · {log.consumer}</span>
                    <span className={log.status >= 400 ? "font-semibold text-danger" : "font-semibold text-mint"}>{log.status}</span>
                    <span className="text-muted">{log.latencyMs}ms</span>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <aside className="grid gap-5">
            <article className="rounded-lg border border-line bg-panel p-5 shadow-soft">
              <h2 className="text-lg font-semibold">API Keys</h2>
              <div className="mt-4 grid gap-4">
                {apiKeys.map((key) => (
                  <div key={key.prefix}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span>{key.label}</span>
                      <strong>{rateLimitPercent(key)}%</strong>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-canvas">
                      <div className="h-full rounded-full bg-accent" style={{ width: `${rateLimitPercent(key)}%` }} />
                    </div>
                    <p className="mt-1 font-mono text-xs text-muted">{key.prefix} · {key.used}/{key.limit}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-lg border border-line bg-panel p-5 shadow-soft">
              <h2 className="text-lg font-semibold">Upstream Health</h2>
              <div className="mt-4 grid gap-3">
                {upstreams.map((upstream) => (
                  <div className="rounded-md border border-line bg-canvas p-3" key={upstream.name}>
                    <div className="flex items-center justify-between">
                      <strong>{upstream.name}</strong>
                      <span className={`rounded-full px-2 py-1 text-xs ${healthTone(upstream.health)}`}>{upstream.health}</span>
                    </div>
                    <p className="mt-2 text-xs text-muted">{upstream.url}</p>
                    <p className="mt-1 text-sm">Latency: {upstream.latencyMs || "n/a"}ms</p>
                  </div>
                ))}
              </div>
            </article>
          </aside>
        </section>
      </section>
    </main>
  );
}

function Metric({ label, value, detail }: { label: string; value: string | number; detail: string }) {
  return (
    <article className="rounded-lg border border-line bg-panel p-5 shadow-soft">
      <span className="text-sm text-muted">{label}</span>
      <strong className="mt-2 block text-2xl">{value}</strong>
      <p className="mt-2 text-sm text-muted">{detail}</p>
    </article>
  );
}

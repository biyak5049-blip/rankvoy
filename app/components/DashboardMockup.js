import { Mail, Search, TrendingUp } from "lucide-react";

const stats = [
  { label: "Avg. position", value: "6.4", change: "+1.2", icon: Search },
  { label: "Open rate", value: "41%", change: "+4.8%", icon: Mail },
  { label: "Organic clicks", value: "18.2k", change: "+12%", icon: TrendingUp },
];

const keywords = [
  { term: "email seo software", rank: "3" },
  { term: "campaign analytics", rank: "7" },
  { term: "rank tracking tool", rank: "11" },
];

const bars = [42, 55, 48, 70, 64, 82, 76];

export default function DashboardMockup() {
  return (
    <div className="rounded-2xl border border-line bg-white shadow-[0_30px_80px_-40px_rgba(79,70,229,0.55)]">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        <span className="ml-2 font-mono text-xs text-muted">app.rankvoy.com/overview</span>
      </div>

      <div className="grid sm:grid-cols-[180px_1fr]">
        <aside className="hidden border-r border-line bg-soft/70 p-4 sm:block">
          <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
            Workspace
          </p>
          <ul className="mt-3 space-y-1 text-sm">
            {["Overview", "Keywords", "Campaigns", "Automations"].map((item, index) => (
              <li
                key={item}
                className={`rounded-lg px-3 py-2 ${
                  index === 0
                    ? "bg-white font-medium text-accent shadow-sm"
                    : "text-muted"
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
        </aside>

        <div className="space-y-4 p-4 sm:p-5">
          <div className="grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="rounded-xl border border-line p-3">
                  <div className="flex items-center justify-between text-muted">
                    <span className="text-xs">{stat.label}</span>
                    <Icon size={14} className="text-accent" />
                  </div>
                  <p className="mt-2 text-xl font-semibold tracking-tight text-navy">
                    {stat.value}
                  </p>
                  <p className="text-xs font-medium text-emerald-600">{stat.change}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-3 lg:grid-cols-5">
            <div className="rounded-xl border border-line p-4 lg:col-span-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-navy">Traffic to campaigns</p>
                <span className="text-xs text-muted">Last 7 days</span>
              </div>
              <div className="mt-5 flex h-28 items-end gap-2">
                {bars.map((height, index) => (
                  <div
                    key={index}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-indigo-600 to-blue-400"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-line p-4 lg:col-span-2">
              <p className="text-sm font-medium text-navy">Keyword movement</p>
              <ul className="mt-3 space-y-3">
                {keywords.map((keyword) => (
                  <li key={keyword.term} className="flex items-center justify-between gap-3">
                    <span className="truncate text-xs text-muted">{keyword.term}</span>
                    <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-accent">
                      #{keyword.rank}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

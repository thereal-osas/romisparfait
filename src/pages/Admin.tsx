import { useState, useEffect } from "react";
import { formatNaira } from "@/data/parfaits";
import type { Order } from "@/pages/Order";
import {
  CheckCircle2,
  XCircle,
  Clock,
  LogOut,
  Package,
  RefreshCw,
} from "lucide-react";

const ADMIN_PASSWORD =
  (import.meta as unknown as { env: Record<string, string> }).env
    ?.VITE_ADMIN_PASSWORD ?? "romi2025";

const statusConfig = {
  pending: {
    label: "Pending",
    icon: Clock,
    cls: "bg-amber-100 text-amber-700 border-amber-200",
  },
  confirmed: {
    label: "Confirmed",
    icon: CheckCircle2,
    cls: "bg-emerald-100 text-emerald-700 border-emerald-200",
  },
  rejected: {
    label: "Rejected",
    icon: XCircle,
    cls: "bg-red-100 text-red-700 border-red-200",
  },
};

const Admin = () => {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [pwError, setPwError] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<"all" | Order["status"]>("all");

  const loadOrders = () => {
    const raw = localStorage.getItem("romi_orders");
    setOrders(raw ? (JSON.parse(raw) as Order[]) : []);
  };

  useEffect(() => {
    if (authed) loadOrders();
  }, [authed]);

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) {
      setAuthed(true);
      setPwError(false);
    } else {
      setPwError(true);
    }
  };

  const updateStatus = (id: string, status: Order["status"]) => {
    const updated = orders.map((o) => (o.id === id ? { ...o, status } : o));
    setOrders(updated);
    localStorage.setItem("romi_orders", JSON.stringify(updated));
  };

  const clearRejected = () => {
    const filtered = orders.filter((o) => o.status !== "rejected");
    setOrders(filtered);
    localStorage.setItem("romi_orders", JSON.stringify(filtered));
  };

  const visible =
    filter === "all" ? orders : orders.filter((o) => o.status === filter);

  const counts = {
    all: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    confirmed: orders.filter((o) => o.status === "confirmed").length,
    rejected: orders.filter((o) => o.status === "rejected").length,
  };

  /* ── Login screen ──────────────────────────────────────────── */
  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <h1 className="font-serif text-4xl text-primary mb-1">
              Romi's <span className="italic text-coral">Admin</span>
            </h1>
            <p className="text-sm text-muted-foreground">
              Order management dashboard
            </p>
          </div>

          <form
            onSubmit={login}
            className="bg-card rounded-3xl shadow-soft border border-border/50 p-8 space-y-5"
          >
            <label className="block">
              <span className="block text-sm font-medium text-primary mb-2">
                Admin password
              </span>
              <input
                type="password"
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-coral/40 focus:border-coral transition-all"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                autoFocus
                required
              />
            </label>
            {pwError && (
              <p className="text-sm text-red-500">Incorrect password.</p>
            )}
            <button
              type="submit"
              className="w-full bg-coral text-coral-foreground rounded-full px-6 py-3 font-medium shadow-glow hover:-translate-y-0.5 transition-smooth"
            >
              Sign in
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* ── Dashboard ────────────────────────────────────────────── */
  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="bg-primary text-primary-foreground px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Package size={20} className="text-accent" />
          <span className="font-serif text-xl">
            Romi's{" "}
            <span className="italic text-accent">Order Dashboard</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={loadOrders}
            className="flex items-center gap-1.5 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
          >
            <RefreshCw size={14} /> Refresh
          </button>
          <button
            onClick={() => setAuthed(false)}
            className="flex items-center gap-1.5 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-10">
        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {(
            [
              { key: "all", label: "Total Orders", color: "text-primary" },
              { key: "pending", label: "Pending", color: "text-amber-600" },
              { key: "confirmed", label: "Confirmed", color: "text-emerald-600" },
              { key: "rejected", label: "Rejected", color: "text-red-500" },
            ] as const
          ).map(({ key, label, color }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`bg-card rounded-2xl border-2 p-4 text-left transition-all hover:-translate-y-0.5 ${
                filter === key
                  ? "border-coral shadow-glow"
                  : "border-border/50 shadow-soft"
              }`}
            >
              <p className={`font-serif text-3xl font-semibold ${color}`}>
                {counts[key]}
              </p>
              <p className="text-sm text-muted-foreground mt-1">{label}</p>
            </button>
          ))}
        </div>

        {/* Orders list */}
        {visible.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Package size={40} className="mx-auto mb-4 opacity-30" />
            <p className="font-serif text-xl">No orders yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {visible.map((order) => {
              const sc = statusConfig[order.status];
              const StatusIcon = sc.icon;
              return (
                <div
                  key={order.id}
                  className="bg-card rounded-2xl border border-border/50 shadow-soft p-5 md:p-6"
                >
                  {/* Header row */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <p className="font-serif text-xl text-primary">
                        {order.name}
                      </p>
                      <p className="text-xs text-muted-foreground font-mono mt-0.5">
                        {order.id} &bull;{" "}
                        {new Date(order.date).toLocaleString("en-NG", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold ${sc.cls}`}
                    >
                      <StatusIcon size={13} />
                      {sc.label}
                    </span>
                  </div>

                  {/* Details grid */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2 text-sm mb-4">
                    <Detail label="Flavour" value={order.flavour} />
                    <Detail label="Quantity" value={`×${order.quantity}`} />
                    <Detail
                      label="Total"
                      value={formatNaira(order.total)}
                      highlight
                    />
                    <Detail label="Phone" value={order.phone} />
                    <Detail label="Email" value={order.email} />
                    <Detail label="Address" value={order.address} />
                    {order.notes && (
                      <Detail label="Notes" value={order.notes} span />
                    )}
                    {order.custom && order.customNotes && (
                      <Detail
                        label="Custom request"
                        value={order.customNotes}
                        span
                      />
                    )}
                    {order.proofFileName && (
                      <Detail
                        label="Proof of payment"
                        value={order.proofFileName}
                      />
                    )}
                  </div>

                  {/* Action buttons */}
                  {order.status === "pending" && (
                    <div className="flex gap-3 flex-wrap pt-3 border-t border-border/40">
                      <button
                        onClick={() => updateStatus(order.id, "confirmed")}
                        className="flex items-center gap-2 bg-emerald-600 text-white rounded-full px-5 py-2 text-sm font-medium hover:-translate-y-0.5 transition-smooth"
                      >
                        <CheckCircle2 size={15} /> Confirm Order
                      </button>
                      <button
                        onClick={() => updateStatus(order.id, "rejected")}
                        className="flex items-center gap-2 bg-red-500 text-white rounded-full px-5 py-2 text-sm font-medium hover:-translate-y-0.5 transition-smooth"
                      >
                        <XCircle size={15} /> Reject Order
                      </button>
                      <a
                        href={`https://wa.me/${order.whatsapp}?text=${encodeURIComponent(
                          `Hi ${order.name}! This is Romi 🍓 I've received your order (${order.id}) and your bank transfer. I'll get it ready for delivery. Thank you! 💚`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-primary text-primary-foreground rounded-full px-5 py-2 text-sm font-medium hover:-translate-y-0.5 transition-smooth"
                      >
                        WhatsApp Customer
                      </a>
                    </div>
                  )}

                  {order.status === "confirmed" && (
                    <div className="flex gap-3 flex-wrap pt-3 border-t border-border/40">
                      <a
                        href={`https://wa.me/${order.whatsapp}?text=${encodeURIComponent(
                          `Hi ${order.name}! 🍓 Your order is confirmed and will be ready for delivery. We'll reach out to confirm the delivery time. Thank you!`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-primary text-primary-foreground rounded-full px-5 py-2 text-sm font-medium hover:-translate-y-0.5 transition-smooth"
                      >
                        WhatsApp Customer
                      </a>
                      <button
                        onClick={() => updateStatus(order.id, "rejected")}
                        className="flex items-center gap-2 border border-red-300 text-red-500 rounded-full px-5 py-2 text-sm font-medium hover:bg-red-50 transition-smooth"
                      >
                        <XCircle size={15} /> Mark Rejected
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Clear rejected */}
        {counts.rejected > 0 && (
          <div className="mt-8 text-center">
            <button
              onClick={clearRejected}
              className="text-sm text-muted-foreground hover:text-red-500 underline transition-colors"
            >
              Clear all rejected orders
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const Detail = ({
  label,
  value,
  highlight,
  span,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  span?: boolean;
}) => (
  <div className={span ? "col-span-2 md:col-span-3" : ""}>
    <p className="text-xs text-muted-foreground">{label}</p>
    <p
      className={`font-medium ${
        highlight ? "text-coral font-serif text-lg" : "text-foreground"
      }`}
    >
      {value}
    </p>
  </div>
);

export default Admin;

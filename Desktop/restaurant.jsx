import { useState, useEffect } from "react";

const COLORS = {
  primary: "#C0392B",
  primaryLight: "#E74C3C",
  primaryDark: "#922B21",
  accent: "#F39C12",
  bg: "#0D0D0D",
  surface: "#161616",
  surface2: "#1E1E1E",
  surface3: "#252525",
  border: "rgba(255,255,255,0.08)",
  border2: "rgba(255,255,255,0.14)",
  text: "#F0EDE8",
  textMuted: "#9A9690",
  textDim: "#5A5754",
  success: "#27AE60",
  warning: "#F39C12",
  info: "#2980B9",
};

const mockCustomers = [
  { id: 1, name: "Priya Sharma", phone: "+91 98765 43210", email: "priya@example.com", visits: 14, segment: "Frequent", preferences: "Vegetarian, South Indian", points: 420, lastVisit: "2026-04-10", rating: 5 },
  { id: 2, name: "Rahul Mehta", phone: "+91 87654 32109", email: "rahul@example.com", visits: 3, segment: "New", preferences: "North Indian, Tandoor", points: 90, lastVisit: "2026-04-08", rating: 4 },
  { id: 3, name: "Ananya Iyer", phone: "+91 76543 21098", email: "ananya@example.com", visits: 1, segment: "Inactive", preferences: "Continental", points: 30, lastVisit: "2026-01-15", rating: 3 },
  { id: 4, name: "Karthik Nair", phone: "+91 65432 10987", email: "karthik@example.com", visits: 22, segment: "Frequent", preferences: "Kerala cuisine, Seafood", points: 660, lastVisit: "2026-04-12", rating: 5 },
  { id: 5, name: "Divya Reddy", phone: "+91 54321 09876", email: "divya@example.com", visits: 7, segment: "Regular", preferences: "Biryani, Mughlai", points: 210, lastVisit: "2026-03-28", rating: 4 },
  { id: 6, name: "Arjun Pillai", phone: "+91 43210 98765", email: "arjun@example.com", visits: 19, segment: "Frequent", preferences: "Chettinad, Spicy", points: 570, lastVisit: "2026-04-11", rating: 5 },
];

const mockReservations = [
  { id: 1, customer: "Priya Sharma", date: "2026-04-14", time: "7:30 PM", table: 4, guests: 2, status: "booked" },
  { id: 2, customer: "Rahul Mehta", date: "2026-04-14", time: "8:00 PM", table: 7, guests: 4, status: "booked" },
  { id: 3, customer: "Karthik Nair", date: "2026-04-13", time: "1:00 PM", table: 2, guests: 6, status: "booked" },
  { id: 4, customer: "Ananya Iyer", date: "2026-04-12", time: "7:00 PM", table: 5, guests: 2, status: "cancelled" },
  { id: 5, customer: "Divya Reddy", date: "2026-04-15", time: "8:30 PM", table: 9, guests: 3, status: "booked" },
];

const mockCampaigns = [
  { id: 1, title: "Weekend Special", message: "20% off this weekend! Come dine with us.", target: "All Customers", sent: 143, opened: 89, status: "sent", date: "2026-04-10" },
  { id: 2, title: "Loyalty Reward", message: "You've earned a free dessert on your next visit!", target: "Frequent", sent: 38, opened: 34, status: "sent", date: "2026-04-08" },
  { id: 3, title: "Win-Back Offer", message: "We miss you! Here's 30% off to bring you back.", target: "Inactive", sent: 22, opened: 8, status: "sent", date: "2026-04-05" },
  { id: 4, title: "Festive Brunch", message: "Join us for a special Easter brunch this Sunday.", target: "Regular", sent: 0, opened: 0, status: "draft", date: "2026-04-13" },
];

const mockFeedback = [
  { id: 1, customer: "Priya Sharma", rating: 5, review: "Absolutely fantastic food and service. The South Indian platter was divine!", date: "2026-04-11" },
  { id: 2, customer: "Karthik Nair", rating: 5, review: "Best Kerala sadya in Bangalore, hands down. Will keep coming back.", date: "2026-04-12" },
  { id: 3, customer: "Rahul Mehta", rating: 4, review: "Great ambience, food was excellent. Slightly long wait time.", date: "2026-04-09" },
  { id: 4, customer: "Ananya Iyer", rating: 3, review: "Average experience this time. Hope the quality improves.", date: "2026-04-13" },
  { id: 5, customer: "Divya Reddy", rating: 4, review: "The biryani is consistently amazing. Love this place!", date: "2026-03-29" },
];

const Stars = ({ count, size = 14 }) => (
  <span style={{ color: COLORS.accent, fontSize: size }}>
    {"★".repeat(count)}{"☆".repeat(5 - count)}
  </span>
);

const Badge = ({ label, type }) => {
  const map = {
    Frequent: { bg: "#1A3A2A", color: "#27AE60", border: "#27AE60" },
    Regular: { bg: "#1A2A3A", color: "#2980B9", border: "#2980B9" },
    New: { bg: "#2A2A1A", color: "#F39C12", border: "#F39C12" },
    Inactive: { bg: "#2A1A1A", color: "#E74C3C", border: "#E74C3C" },
    booked: { bg: "#1A3A2A", color: "#27AE60", border: "#27AE60" },
    cancelled: { bg: "#2A1A1A", color: "#E74C3C", border: "#E74C3C" },
    sent: { bg: "#1A3A2A", color: "#27AE60", border: "#27AE60" },
    draft: { bg: "#2A2A1A", color: "#F39C12", border: "#F39C12" },
  };
  const s = map[type || label] || { bg: "#222", color: "#aaa", border: "#444" };
  return (
    <span style={{
      background: s.bg, color: s.color, border: `1px solid ${s.border}33`,
      padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500, letterSpacing: 0.3
    }}>{label}</span>
  );
};

const StatCard = ({ label, value, sub, accent }) => (
  <div style={{
    background: COLORS.surface2, border: `1px solid ${COLORS.border}`,
    borderRadius: 14, padding: "1.25rem 1.5rem", flex: 1,
    borderTop: `3px solid ${accent || COLORS.primary}`
  }}>
    <div style={{ fontSize: 12, color: COLORS.textMuted, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>{label}</div>
    <div style={{ fontSize: 32, fontWeight: 700, color: COLORS.text, fontFamily: "'Georgia', serif" }}>{value}</div>
    {sub && <div style={{ fontSize: 12, color: COLORS.textDim, marginTop: 4 }}>{sub}</div>}
  </div>
);

const Section = ({ title, children }) => (
  <div style={{ marginBottom: "2.5rem" }}>
    <h2 style={{
      fontSize: 11, letterSpacing: 2, textTransform: "uppercase",
      color: COLORS.textMuted, marginBottom: "1.25rem", fontWeight: 500,
      paddingBottom: 8, borderBottom: `1px solid ${COLORS.border}`
    }}>{title}</h2>
    {children}
  </div>
);

const Input = ({ placeholder, value, onChange, type = "text" }) => (
  <input
    type={type}
    placeholder={placeholder}
    value={value}
    onChange={e => onChange(e.target.value)}
    style={{
      background: COLORS.surface3, border: `1px solid ${COLORS.border2}`,
      color: COLORS.text, padding: "9px 14px", borderRadius: 8,
      fontSize: 13, outline: "none", width: "100%", boxSizing: "border-box"
    }}
  />
);

const Btn = ({ children, onClick, variant = "primary", small }) => {
  const styles = {
    primary: { background: COLORS.primary, color: "#fff", border: "none" },
    ghost: { background: "transparent", color: COLORS.textMuted, border: `1px solid ${COLORS.border2}` },
    danger: { background: "#2A1A1A", color: COLORS.primaryLight, border: `1px solid ${COLORS.primary}33` },
  };
  return (
    <button onClick={onClick} style={{
      ...styles[variant], padding: small ? "6px 14px" : "9px 20px",
      borderRadius: 8, fontSize: small ? 12 : 13, fontWeight: 500, cursor: "pointer",
      letterSpacing: 0.3
    }}>{children}</button>
  );
};

// ─── Dashboard ───────────────────────────────────────────────────────────────
const Dashboard = ({ customers, reservations, campaigns, feedback }) => {
  const frequent = customers.filter(c => c.segment === "Frequent").length;
  const inactive = customers.filter(c => c.segment === "Inactive").length;
  const todayRes = reservations.filter(r => r.date === "2026-04-13" && r.status === "booked").length;
  const avgRating = (feedback.reduce((a, b) => a + b.rating, 0) / feedback.length).toFixed(1);

  return (
    <div>
      <Section title="Overview">
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <StatCard label="Total Customers" value={customers.length} sub="All time" accent={COLORS.primary} />
          <StatCard label="Frequent Visitors" value={frequent} sub="14+ visits" accent="#27AE60" />
          <StatCard label="Today's Reservations" value={todayRes} sub="April 13" accent="#2980B9" />
          <StatCard label="Avg. Rating" value={`${avgRating} ★`} sub="All reviews" accent={COLORS.accent} />
        </div>
      </Section>

      <Section title="Campaigns performance">
        <div style={{ background: COLORS.surface2, borderRadius: 14, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                {["Campaign", "Target", "Sent", "Opened", "Rate", "Status"].map(h => (
                  <th key={h} style={{ padding: "10px 16px", textAlign: "left", color: COLORS.textMuted, fontWeight: 500, fontSize: 11, letterSpacing: 0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c, i) => (
                <tr key={c.id} style={{ borderBottom: i < campaigns.length - 1 ? `1px solid ${COLORS.border}` : "none" }}>
                  <td style={{ padding: "12px 16px", color: COLORS.text, fontWeight: 500 }}>{c.title}</td>
                  <td style={{ padding: "12px 16px", color: COLORS.textMuted }}>{c.target}</td>
                  <td style={{ padding: "12px 16px", color: COLORS.text }}>{c.sent}</td>
                  <td style={{ padding: "12px 16px", color: COLORS.text }}>{c.opened}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ flex: 1, background: COLORS.surface3, borderRadius: 4, height: 4, overflow: "hidden", minWidth: 60 }}>
                        <div style={{ width: `${c.sent > 0 ? Math.round(c.opened / c.sent * 100) : 0}%`, background: COLORS.primary, height: "100%", borderRadius: 4 }} />
                      </div>
                      <span style={{ color: COLORS.textMuted, fontSize: 12, minWidth: 30 }}>{c.sent > 0 ? Math.round(c.opened / c.sent * 100) : 0}%</span>
                    </div>
                  </td>
                  <td style={{ padding: "12px 16px" }}><Badge label={c.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Recent activity">
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 240, background: COLORS.surface2, borderRadius: 14, border: `1px solid ${COLORS.border}`, padding: "1rem 1.25rem" }}>
            <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: COLORS.textMuted, marginBottom: 14 }}>Segment breakdown</div>
            {[
              { label: "Frequent", count: frequent, color: "#27AE60" },
              { label: "Regular", count: customers.filter(c => c.segment === "Regular").length, color: "#2980B9" },
              { label: "New", count: customers.filter(c => c.segment === "New").length, color: COLORS.accent },
              { label: "Inactive", count: inactive, color: COLORS.primaryLight },
            ].map(s => (
              <div key={s.label} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: COLORS.textMuted }}>{s.label}</span>
                  <span style={{ fontSize: 12, color: COLORS.text }}>{s.count}</span>
                </div>
                <div style={{ background: COLORS.surface3, borderRadius: 4, height: 5 }}>
                  <div style={{ width: `${Math.round(s.count / customers.length * 100)}%`, background: s.color, height: "100%", borderRadius: 4 }} />
                </div>
              </div>
            ))}
          </div>
          <div style={{ flex: 1, minWidth: 240, background: COLORS.surface2, borderRadius: 14, border: `1px solid ${COLORS.border}`, padding: "1rem 1.25rem" }}>
            <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: COLORS.textMuted, marginBottom: 14 }}>Top customers by points</div>
            {[...customers].sort((a, b) => b.points - a.points).slice(0, 4).map(c => (
              <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: "50%", background: COLORS.primary + "22",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700, color: COLORS.primary, flexShrink: 0
                }}>{c.name.split(" ").map(n => n[0]).join("")}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, color: COLORS.text, fontWeight: 500 }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: COLORS.textMuted }}>{c.visits} visits</div>
                </div>
                <div style={{ fontSize: 13, color: COLORS.accent, fontWeight: 700 }}>{c.points} pts</div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
};

// ─── Customers ───────────────────────────────────────────────────────────────
const Customers = ({ customers, setCustomers }) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", preferences: "" });

  const filtered = customers.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || c.segment === filter;
    return matchSearch && matchFilter;
  });

  const addCustomer = () => {
    if (!form.name) return;
    const newC = { ...form, id: Date.now(), visits: 0, segment: "New", points: 0, lastVisit: new Date().toISOString().split("T")[0], rating: 0 };
    setCustomers(prev => [newC, ...prev]);
    setForm({ name: "", phone: "", email: "", preferences: "" });
    setShowForm(false);
  };

  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginBottom: "1.5rem", flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 180 }}>
          <Input placeholder="Search customers..." value={search} onChange={setSearch} />
        </div>
        {["All", "Frequent", "Regular", "New", "Inactive"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            background: filter === f ? COLORS.primary : COLORS.surface3,
            color: filter === f ? "#fff" : COLORS.textMuted,
            border: `1px solid ${filter === f ? COLORS.primary : COLORS.border2}`,
            padding: "8px 14px", borderRadius: 8, fontSize: 12, cursor: "pointer"
          }}>{f}</button>
        ))}
        <Btn onClick={() => setShowForm(!showForm)}>+ Add Customer</Btn>
      </div>

      {showForm && (
        <div style={{ background: COLORS.surface2, border: `1px solid ${COLORS.border2}`, borderRadius: 14, padding: "1.25rem", marginBottom: "1.5rem" }}>
          <div style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 14, fontWeight: 500 }}>New customer</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <Input placeholder="Full name" value={form.name} onChange={v => setForm(p => ({ ...p, name: v }))} />
            <Input placeholder="Phone number" value={form.phone} onChange={v => setForm(p => ({ ...p, phone: v }))} />
            <Input placeholder="Email address" value={form.email} onChange={v => setForm(p => ({ ...p, email: v }))} />
            <Input placeholder="Food preferences" value={form.preferences} onChange={v => setForm(p => ({ ...p, preferences: v }))} />
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            <Btn onClick={addCustomer}>Save Customer</Btn>
            <Btn variant="ghost" onClick={() => setShowForm(false)}>Cancel</Btn>
          </div>
        </div>
      )}

      <div style={{ background: COLORS.surface2, borderRadius: 14, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
              {["Customer", "Contact", "Visits", "Points", "Segment", "Last Visit"].map(h => (
                <th key={h} style={{ padding: "10px 16px", textAlign: "left", color: COLORS.textMuted, fontWeight: 500, fontSize: 11, letterSpacing: 0.5 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => (
              <tr key={c.id} style={{ borderBottom: i < filtered.length - 1 ? `1px solid ${COLORS.border}` : "none" }}>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{
                      width: 34, height: 34, borderRadius: "50%", background: COLORS.primary + "22",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, fontWeight: 700, color: COLORS.primary, flexShrink: 0
                    }}>{c.name.split(" ").map(n => n[0]).join("")}</div>
                    <div>
                      <div style={{ fontWeight: 500, color: COLORS.text }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: COLORS.textDim }}>{c.preferences}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "12px 16px", color: COLORS.textMuted }}>
                  <div>{c.phone}</div>
                  <div style={{ fontSize: 11 }}>{c.email}</div>
                </td>
                <td style={{ padding: "12px 16px", color: COLORS.text, fontWeight: 600 }}>{c.visits}</td>
                <td style={{ padding: "12px 16px", color: COLORS.accent, fontWeight: 600 }}>{c.points}</td>
                <td style={{ padding: "12px 16px" }}><Badge label={c.segment} /></td>
                <td style={{ padding: "12px 16px", color: COLORS.textMuted, fontSize: 12 }}>{c.lastVisit}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding: "2rem", textAlign: "center", color: COLORS.textDim }}>No customers found.</div>
        )}
      </div>
    </div>
  );
};

// ─── Reservations ────────────────────────────────────────────────────────────
const Reservations = ({ reservations, setReservations }) => {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ customer: "", date: "", time: "", table: "", guests: "" });

  const addRes = () => {
    if (!form.customer || !form.date) return;
    setReservations(prev => [{ ...form, id: Date.now(), status: "booked", table: Number(form.table) || 1, guests: Number(form.guests) || 2 }, ...prev]);
    setForm({ customer: "", date: "", time: "", table: "", guests: "" });
    setShowForm(false);
  };

  const cancel = (id) => setReservations(prev => prev.map(r => r.id === id ? { ...r, status: "cancelled" } : r));

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div style={{ fontSize: 12, color: COLORS.textMuted }}>
          {reservations.filter(r => r.status === "booked").length} active reservations
        </div>
        <Btn onClick={() => setShowForm(!showForm)}>+ New Reservation</Btn>
      </div>

      {showForm && (
        <div style={{ background: COLORS.surface2, border: `1px solid ${COLORS.border2}`, borderRadius: 14, padding: "1.25rem", marginBottom: "1.5rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <Input placeholder="Customer name" value={form.customer} onChange={v => setForm(p => ({ ...p, customer: v }))} />
            <Input placeholder="Date (YYYY-MM-DD)" value={form.date} onChange={v => setForm(p => ({ ...p, date: v }))} />
            <Input placeholder="Time (e.g. 7:30 PM)" value={form.time} onChange={v => setForm(p => ({ ...p, time: v }))} />
            <Input placeholder="Table number" value={form.table} onChange={v => setForm(p => ({ ...p, table: v }))} />
            <Input placeholder="Guests" value={form.guests} onChange={v => setForm(p => ({ ...p, guests: v }))} />
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            <Btn onClick={addRes}>Book Table</Btn>
            <Btn variant="ghost" onClick={() => setShowForm(false)}>Cancel</Btn>
          </div>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
        {reservations.map(r => (
          <div key={r.id} style={{
            background: COLORS.surface2, border: `1px solid ${r.status === "cancelled" ? COLORS.primary + "33" : COLORS.border}`,
            borderRadius: 14, padding: "1.25rem",
            opacity: r.status === "cancelled" ? 0.6 : 1
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ fontWeight: 600, color: COLORS.text, fontSize: 15 }}>{r.customer}</div>
              <Badge label={r.status} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[["Date", r.date], ["Time", r.time], ["Table", `#${r.table}`], ["Guests", `${r.guests} pax`]].map(([l, v]) => (
                <div key={l}>
                  <div style={{ fontSize: 10, letterSpacing: 0.8, textTransform: "uppercase", color: COLORS.textDim, marginBottom: 2 }}>{l}</div>
                  <div style={{ fontSize: 13, color: COLORS.text, fontWeight: 500 }}>{v}</div>
                </div>
              ))}
            </div>
            {r.status === "booked" && (
              <div style={{ marginTop: 14, paddingTop: 12, borderTop: `1px solid ${COLORS.border}` }}>
                <Btn variant="danger" small onClick={() => cancel(r.id)}>Cancel Booking</Btn>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Campaigns ───────────────────────────────────────────────────────────────
const Campaigns = ({ campaigns, setCampaigns }) => {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", message: "", target: "All Customers" });

  const createCampaign = () => {
    if (!form.title) return;
    setCampaigns(prev => [{ ...form, id: Date.now(), sent: 0, opened: 0, status: "draft", date: new Date().toISOString().split("T")[0] }, ...prev]);
    setForm({ title: "", message: "", target: "All Customers" });
    setShowForm(false);
  };

  const sendCampaign = (id) => {
    setCampaigns(prev => prev.map(c => c.id === id ? { ...c, status: "sent", sent: Math.floor(Math.random() * 80) + 50, opened: Math.floor(Math.random() * 40) + 20 } : c));
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "1.5rem" }}>
        <Btn onClick={() => setShowForm(!showForm)}>+ Create Campaign</Btn>
      </div>

      {showForm && (
        <div style={{ background: COLORS.surface2, border: `1px solid ${COLORS.border2}`, borderRadius: 14, padding: "1.25rem", marginBottom: "1.5rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Input placeholder="Campaign title" value={form.title} onChange={v => setForm(p => ({ ...p, title: v }))} />
            <textarea
              placeholder="Message content..."
              value={form.message}
              onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
              rows={3}
              style={{
                background: COLORS.surface3, border: `1px solid ${COLORS.border2}`, color: COLORS.text,
                padding: "9px 14px", borderRadius: 8, fontSize: 13, outline: "none", resize: "vertical", fontFamily: "inherit"
              }}
            />
            <select value={form.target} onChange={e => setForm(p => ({ ...p, target: e.target.value }))} style={{
              background: COLORS.surface3, border: `1px solid ${COLORS.border2}`, color: COLORS.text,
              padding: "9px 14px", borderRadius: 8, fontSize: 13, outline: "none"
            }}>
              {["All Customers", "Frequent", "Regular", "New", "Inactive"].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            <Btn onClick={createCampaign}>Save Draft</Btn>
            <Btn variant="ghost" onClick={() => setShowForm(false)}>Cancel</Btn>
          </div>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {campaigns.map(c => (
          <div key={c.id} style={{ background: COLORS.surface2, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "1.25rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div>
                <div style={{ fontWeight: 600, color: COLORS.text, fontSize: 15 }}>{c.title}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>Target: {c.target} · {c.date}</div>
              </div>
              <Badge label={c.status} />
            </div>
            <div style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 14, padding: "10px 14px", background: COLORS.surface3, borderRadius: 8, fontStyle: "italic" }}>
              "{c.message}"
            </div>
            {c.status === "sent" ? (
              <div style={{ display: "flex", gap: 24 }}>
                {[["Sent", c.sent], ["Opened", c.opened], ["Open rate", `${Math.round(c.opened / c.sent * 100)}%`]].map(([l, v]) => (
                  <div key={l}>
                    <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 0.8, color: COLORS.textDim }}>{l}</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.text }}>{v}</div>
                  </div>
                ))}
              </div>
            ) : (
              <Btn onClick={() => sendCampaign(c.id)}>Send Campaign</Btn>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Loyalty ─────────────────────────────────────────────────────────────────
const Loyalty = ({ customers }) => {
  const tiers = [
    { name: "Bronze", min: 0, max: 199, color: "#CD7F32", icon: "◉" },
    { name: "Silver", min: 200, max: 499, color: "#A8A9AD", icon: "◉" },
    { name: "Gold", min: 500, max: 9999, color: COLORS.accent, icon: "◉" },
  ];

  const getTier = (pts) => tiers.find(t => pts >= t.min && pts <= t.max) || tiers[0];

  return (
    <div>
      <Section title="Tier structure">
        <div style={{ display: "flex", gap: 14, marginBottom: "2rem" }}>
          {tiers.map(t => (
            <div key={t.name} style={{
              flex: 1, background: COLORS.surface2, border: `1px solid ${t.color}33`,
              borderRadius: 14, padding: "1.25rem", borderTop: `3px solid ${t.color}`
            }}>
              <div style={{ fontSize: 24, marginBottom: 8 }}>{t.icon}</div>
              <div style={{ fontWeight: 700, color: t.color, fontSize: 16, marginBottom: 4 }}>{t.name}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted }}>{t.min}–{t.max === 9999 ? "∞" : t.max} points</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Customer loyalty status">
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[...customers].sort((a, b) => b.points - a.points).map(c => {
            const tier = getTier(c.points);
            const nextTier = tiers[tiers.indexOf(tier) + 1];
            const progress = nextTier ? Math.min(100, Math.round((c.points - tier.min) / (nextTier.min - tier.min) * 100)) : 100;
            return (
              <div key={c.id} style={{ background: COLORS.surface2, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "1rem 1.25rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "50%", background: tier.color + "22",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13, fontWeight: 700, color: tier.color
                  }}>{c.name.split(" ").map(n => n[0]).join("")}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <span style={{ fontWeight: 500, color: COLORS.text }}>{c.name}</span>
                      <span style={{ fontSize: 13, color: tier.color, fontWeight: 700 }}>{c.points} pts — {tier.name}</span>
                    </div>
                    <div style={{ background: COLORS.surface3, borderRadius: 4, height: 5 }}>
                      <div style={{ width: `${progress}%`, background: tier.color, height: "100%", borderRadius: 4, transition: "width 0.6s" }} />
                    </div>
                    {nextTier && (
                      <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 4 }}>{nextTier.min - c.points} pts to {nextTier.name}</div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
};

// ─── Feedback ────────────────────────────────────────────────────────────────
const Feedback = ({ feedback }) => {
  const avg = (feedback.reduce((a, b) => a + b.rating, 0) / feedback.length).toFixed(1);
  const dist = [5, 4, 3, 2, 1].map(r => ({ r, count: feedback.filter(f => f.rating === r).length }));

  return (
    <div>
      <Section title="Rating overview">
        <div style={{ display: "flex", gap: 20, background: COLORS.surface2, borderRadius: 14, padding: "1.5rem", border: `1px solid ${COLORS.border}`, marginBottom: "1.5rem" }}>
          <div style={{ textAlign: "center", paddingRight: 24, borderRight: `1px solid ${COLORS.border}`, minWidth: 90 }}>
            <div style={{ fontSize: 52, fontWeight: 700, color: COLORS.text, fontFamily: "Georgia, serif" }}>{avg}</div>
            <Stars count={Math.round(Number(avg))} size={18} />
            <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 6 }}>{feedback.length} reviews</div>
          </div>
          <div style={{ flex: 1 }}>
            {dist.map(({ r, count }) => (
              <div key={r} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: COLORS.textMuted, minWidth: 12 }}>{r}</span>
                <span style={{ color: COLORS.accent, fontSize: 12 }}>★</span>
                <div style={{ flex: 1, background: COLORS.surface3, borderRadius: 4, height: 6 }}>
                  <div style={{ width: `${feedback.length > 0 ? Math.round(count / feedback.length * 100) : 0}%`, background: COLORS.accent, height: "100%", borderRadius: 4 }} />
                </div>
                <span style={{ fontSize: 12, color: COLORS.textDim, minWidth: 16 }}>{count}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Reviews">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {feedback.map(f => (
            <div key={f.id} style={{ background: COLORS.surface2, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "1rem 1.25rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontWeight: 500, color: COLORS.text }}>{f.customer}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Stars count={f.rating} />
                  <span style={{ fontSize: 11, color: COLORS.textDim }}>{f.date}</span>
                </div>
              </div>
              <div style={{ fontSize: 13, color: COLORS.textMuted, lineHeight: 1.6, fontStyle: "italic" }}>"{f.review}"</div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};

// ─── App Shell ───────────────────────────────────────────────────────────────
const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "▤" },
  { id: "customers", label: "Customers", icon: "◉" },
  { id: "reservations", label: "Reservations", icon: "◷" },
  { id: "campaigns", label: "Campaigns", icon: "◈" },
  { id: "loyalty", label: "Loyalty", icon: "◆" },
  { id: "feedback", label: "Feedback", icon: "◎" },
];

export default function App() {
  const [active, setActive] = useState("dashboard");
  const [customers, setCustomers] = useState(mockCustomers);
  const [reservations, setReservations] = useState(mockReservations);
  const [campaigns, setCampaigns] = useState(mockCampaigns);

  const pages = {
    dashboard: <Dashboard customers={customers} reservations={reservations} campaigns={campaigns} feedback={mockFeedback} />,
    customers: <Customers customers={customers} setCustomers={setCustomers} />,
    reservations: <Reservations reservations={reservations} setReservations={setReservations} />,
    campaigns: <Campaigns campaigns={campaigns} setCampaigns={setCampaigns} />,
    loyalty: <Loyalty customers={customers} />,
    feedback: <Feedback feedback={mockFeedback} />,
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: COLORS.bg, fontFamily: "'Georgia', serif", color: COLORS.text }}>
      {/* Sidebar */}
      <div style={{
        width: 220, background: COLORS.surface, borderRight: `1px solid ${COLORS.border}`,
        display: "flex", flexDirection: "column", flexShrink: 0, position: "sticky", top: 0, height: "100vh", overflowY: "auto"
      }}>
        <div style={{ padding: "1.75rem 1.5rem 1rem" }}>
          <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: COLORS.primary, marginBottom: 2 }}>Rasa</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.text }}>Restaurant CRM</div>
        </div>
        <div style={{ padding: "0.5rem 0.75rem", flex: 1 }}>
          {NAV.map(n => (
            <button key={n.id} onClick={() => setActive(n.id)} style={{
              display: "flex", alignItems: "center", gap: 10, width: "100%",
              padding: "10px 12px", borderRadius: 10, marginBottom: 2, cursor: "pointer",
              background: active === n.id ? COLORS.primary + "22" : "transparent",
              border: active === n.id ? `1px solid ${COLORS.primary}44` : "1px solid transparent",
              color: active === n.id ? COLORS.primary : COLORS.textMuted,
              textAlign: "left", fontSize: 13, fontFamily: "inherit"
            }}>
              <span style={{ fontSize: 14 }}>{n.icon}</span>
              {n.label}
            </button>
          ))}
        </div>
        <div style={{ padding: "1rem 1.5rem", borderTop: `1px solid ${COLORS.border}` }}>
          <div style={{ fontSize: 11, color: COLORS.textDim }}>Bengaluru · v1.0</div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        <div style={{ padding: "2rem 2.5rem", maxWidth: 960 }}>
          <div style={{ marginBottom: "2rem" }}>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: COLORS.text, margin: 0 }}>
              {NAV.find(n => n.id === active)?.label}
            </h1>
            <div style={{ fontSize: 12, color: COLORS.textDim, marginTop: 4 }}>April 13, 2026</div>
          </div>
          {pages[active]}
        </div>
      </div>
    </div>
  );
}

import { Shell } from "@/components/SiteChrome";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";

const statuses = ["new", "reviewing", "accepted", "declined"] as const;
type Status = (typeof statuses)[number];

function Dashboard() {
  const utils = trpc.useUtils();
  const applications = trpc.applications.list.useQuery();
  const messages = trpc.contact.list.useQuery();
  const setStatus = trpc.applications.setStatus.useMutation({ onSuccess: () => utils.applications.list.invalidate() });
  const cell: React.CSSProperties = { padding: "10px 12px", borderBottom: "1px solid var(--line)", verticalAlign: "top", fontSize: ".85rem" };

  return (
    <>
      <h2>Candidatures ({applications.data?.length ?? 0})</h2>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr>{["Date", "Parcours", "Candidat", "Pays", "Motivation", "Détails", "Statut"].map(h => <th key={h} style={{ ...cell, textAlign: "left" }}>{h}</th>)}</tr></thead>
          <tbody>
            {applications.data?.map(a => {
              let details: Record<string, string | string[]> = {};
              try { details = JSON.parse(a.details ?? "{}"); } catch { /* ignore */ }
              return (
                <tr key={a.id}>
                  <td style={cell}>{new Date(a.createdAt).toLocaleDateString()}</td>
                  <td style={cell}>{a.category}</td>
                  <td style={cell}><strong>{a.fullName}</strong><br /><a href={`mailto:${a.email}`}>{a.email}</a></td>
                  <td style={cell}>{a.country}</td>
                  <td style={{ ...cell, maxWidth: 320, whiteSpace: "pre-wrap" }}>{a.motivation}</td>
                  <td style={{ ...cell, maxWidth: 320 }}>{Object.entries(details).map(([k, v]) => <div key={k}><em>{k}</em>: {Array.isArray(v) ? v.join(", ") : v}</div>)}</td>
                  <td style={cell}>
                    <select value={a.status} onChange={e => setStatus.mutate({ id: a.id, status: e.target.value as Status })}>
                      {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <h2 style={{ marginTop: 56 }}>Messages de contact ({messages.data?.length ?? 0})</h2>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr>{["Date", "Nom", "E-mail", "Message"].map(h => <th key={h} style={{ ...cell, textAlign: "left" }}>{h}</th>)}</tr></thead>
          <tbody>
            {messages.data?.map(m => (
              <tr key={m.id}>
                <td style={cell}>{new Date(m.createdAt).toLocaleDateString()}</td>
                <td style={cell}>{m.name}</td>
                <td style={cell}><a href={`mailto:${m.email}`}>{m.email}</a></td>
                <td style={{ ...cell, whiteSpace: "pre-wrap" }}>{m.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function Admin() {
  const { language } = useLanguage();
  const fr = language === "fr";
  const { user, loading, logout } = useAuth();
  return (
    <Shell>
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow-line">Xiven / Admin</span>
            <h1>{fr ? "Administration" : "Admin"}</h1>
          </div>
        </section>
        <section className="section">
          <div className="container">
            {loading ? <p>…</p> : !user ? (
              <button className="btn btn-primary-light" onClick={() => startLogin()}>{fr ? "Se connecter" : "Sign in"}</button>
            ) : user.role !== "admin" ? (
              <p>{fr ? "Accès réservé aux administrateurs de Xiven." : "Access is restricted to Xiven administrators."}</p>
            ) : (
              <>
                <p style={{ color: "var(--gray)" }}>{user.name ?? user.email} · <button className="btn btn-outline-light" style={{ padding: "6px 12px" }} onClick={() => logout()}>{fr ? "Déconnexion" : "Sign out"}</button></p>
                <Dashboard />
              </>
            )}
          </div>
        </section>
      </main>
    </Shell>
  );
}

const severities = [
  { label: "Critical", count: 0, className: "critical" },
  { label: "High", count: 0, className: "high" },
  { label: "Medium", count: 0, className: "medium" },
  { label: "Low", count: 0, className: "low" },
];

export default function Home() {
  return (
    <main>
      <header><span className="eyebrow">Security operations</span><h1>VulnTrack</h1><p>Move findings from discovery to verified remediation with evidence and accountability.</p></header>
      <section aria-labelledby="overview-title">
        <div className="section-heading"><h2 id="overview-title">Severity overview</h2><span>New workspace</span></div>
        <div className="grid">{severities.map((item) => <article key={item.label} className={item.className}><strong>{item.count}</strong><span>{item.label}</span></article>)}</div>
      </section>
      <section className="empty" aria-labelledby="start-title"><h2 id="start-title">Start with trustworthy findings</h2><p>The foundation is ready for projects, role-based access, and an auditable remediation workflow.</p></section>
    </main>
  );
}

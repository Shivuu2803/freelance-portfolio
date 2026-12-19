// Small abstract UI previews for each case study, drawn in SVG so they stay crisp and light.
export function WorkThumb({ slug, accent }: { slug: string; accent: string }) {
  return (
    <div
      className="relative aspect-[16/10] overflow-hidden rounded-xl"
      style={{ background: `linear-gradient(135deg, ${accent}1f, ${accent}0a)` }}
    >
      <svg viewBox="0 0 320 200" className="absolute inset-0 size-full" aria-hidden="true">
        {slug === "vendor-fallback" && <Fallback accent={accent} />}
        {slug === "clinic-booking" && <Clinic accent={accent} />}
        {slug === "restaurant-ordering" && <Restaurant accent={accent} />}
        {slug === "gym-membership" && <Gym accent={accent} />}
      </svg>
    </div>
  );
}

function Fallback({ accent }: { accent: string }) {
  return (
    <g fontFamily="monospace" fontSize="9">
      <rect x="18" y="82" width="64" height="36" rx="10" fill="#fff" stroke="#e7e3da" />
      <text x="50" y="103" textAnchor="middle" fill="#16181d">request</text>
      <path d="M82 100h28" stroke={accent} strokeWidth="2" />
      <rect x="110" y="74" width="84" height="52" rx="12" fill={accent} />
      <text x="152" y="97" textAnchor="middle" fill="#fff" fontWeight="600">API gateway</text>
      <text x="152" y="110" textAnchor="middle" fill="#fff" opacity="0.8">auto-fallback</text>
      <path d="M194 92 C214 92 214 56 232 56" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 3" />
      <path d="M194 108 C214 108 214 144 232 144" fill="none" stroke={accent} strokeWidth="2" />
      <rect x="232" y="38" width="72" height="36" rx="10" fill="#fff7ed" stroke="#f59e0b" />
      <text x="268" y="53" textAnchor="middle" fill="#9a3412">vendor A</text>
      <text x="268" y="65" textAnchor="middle" fill="#9a3412">503 ✕</text>
      <rect x="232" y="126" width="72" height="36" rx="10" fill="#fff" stroke={accent} />
      <text x="268" y="141" textAnchor="middle" fill="#16181d">vendor B</text>
      <text x="268" y="153" textAnchor="middle" fill={accent}>200 ✓</text>
      <rect x="18" y="20" width="132" height="22" rx="6" fill="#16181d" />
      <text x="28" y="35" fill="#a7f3d0">+60% throughput</text>
    </g>
  );
}

function Clinic({ accent }: { accent: string }) {
  return (
    <g>
      <rect x="104" y="16" width="112" height="200" rx="16" fill="#fff" stroke="#e7e3da" />
      <rect x="116" y="32" width="60" height="8" rx="4" fill="#16181d" />
      <rect x="116" y="46" width="84" height="6" rx="3" fill="#e7e3da" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={116 + (i % 3) * 30}
          y={66 + Math.floor(i / 3) * 26}
          width="26"
          height="20"
          rx="5"
          fill={i === 4 ? accent : "#fff"}
          stroke={i === 4 ? accent : "#e7e3da"}
        />
      ))}
      <rect x="116" y="130" width="88" height="24" rx="12" fill={accent} />
      <text x="160" y="146" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="600">Pay ₹500 deposit</text>
      <rect x="226" y="56" width="80" height="40" rx="10" fill="#dcfce7" />
      <text x="236" y="74" fontSize="9" fill="#166534" fontWeight="600">WhatsApp</text>
      <text x="236" y="87" fontSize="8" fill="#166534">Booking confirmed ✓</text>
    </g>
  );
}

function Restaurant({ accent }: { accent: string }) {
  const dishes = [
    { veg: true, qty: "− 1 +" },
    { veg: true, qty: "− 2 +" },
    { veg: false, qty: "ADD" },
  ];
  return (
    <g>
      <rect x="36" y="16" width="116" height="200" rx="16" fill="#fff" stroke="#e7e3da" />
      <text x="48" y="38" fontSize="10" fontWeight="700" fill="#16181d">Tadka House</text>
      <text x="48" y="50" fontSize="7" fill="#5b6070">Table 4 · scanned via QR</text>
      {dishes.map((d, i) => {
        const y = 64 + i * 28;
        const color = d.veg ? "#16a34a" : "#b91c1c";
        const added = d.qty !== "ADD";
        return (
          <g key={i}>
            <rect x="48" y={y} width="7" height="7" rx="1" fill="none" stroke={color} />
            <circle cx="51.5" cy={y + 3.5} r="1.8" fill={color} />
            <rect x="60" y={y} width="38" height="6" rx="3" fill="#16181d" opacity="0.75" />
            <rect x="60" y={y + 10} width="22" height="5" rx="2.5" fill="#c9c4b8" />
            <rect x="106" y={y - 2} width="36" height="15" rx="5" fill={added ? accent : "#fff7ed"} stroke={accent} />
            <text x="124" y={y + 8.5} textAnchor="middle" fontSize="7" fontWeight="700" fill={added ? "#fff" : accent}>
              {d.qty}
            </text>
          </g>
        );
      })}
      <rect x="46" y="156" width="96" height="22" rx="8" fill={accent} />
      <text x="94" y="170" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="600">Pay ₹588 with UPI</text>

      <rect x="172" y="34" width="132" height="112" rx="12" fill="#16181d" />
      <text x="184" y="54" fontSize="9" fill="#faf8f4" fontWeight="700">Table 4</text>
      <text x="292" y="54" fontSize="7" textAnchor="end" fill="#9aa1ad">just now</text>
      {["1× Paneer Tikka", "2× Butter Naan", "1× Dal Makhani"].map((t, i) => (
        <text key={t} x="184" y={74 + i * 13} fontSize="8" fill="#d4d4d8" fontFamily="monospace">{t}</text>
      ))}
      <rect x="184" y="118" width="48" height="15" rx="7.5" fill="#065f46" />
      <text x="208" y="128.5" textAnchor="middle" fontSize="7" fill="#a7f3d0">UPI paid</text>
      <rect x="240" y="118" width="52" height="15" rx="7.5" fill="#fff" />
      <text x="266" y="128.5" textAnchor="middle" fontSize="7" fill="#16181d" fontWeight="600">Start cooking</text>
    </g>
  );
}

function Gym({ accent }: { accent: string }) {
  const rows = [
    { initials: "PP", name: "Priya Patel", label: "in 2 days", color: "#b45309" },
    { initials: "KM", name: "Karan Mehta", label: "today", color: "#b45309" },
    { initials: "RV", name: "Rohit Verma", label: "expired", color: "#dc2626" },
    { initials: "DM", name: "Divya Menon", label: "tomorrow", color: "#b45309" },
  ];
  return (
    <g>
      <rect x="16" y="16" width="200" height="168" rx="12" fill="#fff" stroke="#e7e3da" />
      <text x="28" y="36" fontSize="9" fontWeight="700" fill="#16181d">Renewals this week</text>
      {rows.map((r, i) => {
        const y = 56 + i * 30;
        return (
          <g key={r.name}>
            <circle cx="37" cy={y} r="9" fill={accent} opacity="0.15" />
            <text x="37" y={y + 2.5} textAnchor="middle" fontSize="6.5" fontWeight="700" fill={accent}>{r.initials}</text>
            <text x="52" y={y + 3} fontSize="8" fill="#16181d">{r.name}</text>
            <rect x="112" y={y - 7} width="50" height="14" rx="7" fill={r.color} opacity="0.12" />
            <text x="137" y={y + 2.5} textAnchor="middle" fontSize="7" fill={r.color}>{r.label}</text>
            <rect x="168" y={y - 7} width="38" height="14" rx="7" fill="#25d366" />
            <text x="187" y={y + 2.5} textAnchor="middle" fontSize="7" fill="#fff" fontWeight="600">Remind</text>
          </g>
        );
      })}
      <rect x="228" y="24" width="80" height="52" rx="10" fill="#16181d" />
      <text x="238" y="42" fontSize="7" fill="#9aa1ad">Collected</text>
      <text x="238" y="63" fontSize="14" fontWeight="700" fill="#faf8f4">₹1.86L</text>
      <rect x="228" y="92" width="84" height="40" rx="10" fill="#dcfce7" />
      <text x="238" y="109" fontSize="8" fill="#166534" fontWeight="600">WhatsApp</text>
      <text x="238" y="122" fontSize="7" fill="#166534">Reminder sent ✓</text>
    </g>
  );
}

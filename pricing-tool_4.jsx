import React, { useState, useMemo } from 'react';

const bases = { '13': 13250.00, '7': 13500.00, '45': 14000.00 };
const perProgram = { '13': 4416.67, '7': 4500.00, '45': 4666.67 };
const dialsPerProgram = 650;
const lettersPerProgram = 125;
const termLabels = { '13': '13-Month', '7': '7-Month', '45': '45-Day Out' };

const fmt = (v) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtW = (v) => '$' + Math.round(v).toLocaleString('en-US');

export default function PricingTool() {
  const [programs, setPrograms] = useState(3);
  const [term, setTerm] = useState('13');
  const [tableSearch, setTableSearch] = useState('');

  const baseCost = bases[term];
  const addOnCost = perProgram[term];
  const extra = Math.max(0, programs - 3);
  const extraCost = extra * addOnCost;
  const monthly = baseCost + extraCost;
  const dials = programs * dialsPerProgram;
  const letters = programs * lettersPerProgram;
  const annual = monthly * 12;
  const contractVal = term === '45' ? monthly : monthly * parseInt(term);

  const rows = useMemo(() => {
    const all = [];
    for (let i = 3; i <= 100; i++) all.push(i);
    if (!tableSearch) return all;
    return all.filter(r => r.toString().includes(tableSearch));
  }, [tableSearch]);

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', color: '#e8e8ed', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        .tb{flex:1;padding:12px 10px;border:none;border-radius:10px;font-family:'DM Sans',sans-serif;font-size:.8rem;font-weight:600;cursor:pointer;transition:all .25s}
        .tb.on{background:linear-gradient(135deg,#dc2626,#b91c1c);color:#fff;box-shadow:0 4px 20px rgba(220,38,38,.35)}
        .tb.off{background:rgba(255,255,255,.04);color:rgba(255,255,255,.45)}
        .tb.off:hover{background:rgba(255,255,255,.08);color:rgba(255,255,255,.7)}
        .pi{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:10px;color:#ef4444;font-family:'JetBrains Mono',monospace;font-size:2rem;font-weight:700;text-align:center;width:100px;padding:8px;outline:none;transition:border-color .2s}
        .pi:focus{border-color:#dc2626;box-shadow:0 0 0 3px rgba(220,38,38,.15)}
        .sr{display:flex;justify-content:space-between;align-items:center;padding:10px 0}
        .sc{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);border-radius:12px;padding:16px;text-align:center}
        .rr{display:grid;grid-template-columns:55px 1fr 1fr 1fr 1fr;padding:9px 16px;font-size:.75rem;border-bottom:1px solid rgba(255,255,255,.03);transition:background .15s;cursor:pointer}
        .rr:hover{background:rgba(220,38,38,.06)}
        .rr.on{background:rgba(220,38,38,.12);border-left:3px solid #dc2626}
        .si{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:8px;color:#e8e8ed;font-family:'DM Sans',sans-serif;font-size:.8rem;padding:8px 12px;outline:none;width:100%;transition:border-color .2s}
        .si:focus{border-color:rgba(220,38,38,.4)}
        .si::placeholder{color:rgba(255,255,255,.25)}
        .pm{width:36px;height:36px;border-radius:8px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);color:rgba(255,255,255,.6);font-size:1.2rem;cursor:pointer;display:flex;align-items:center;justify-content:center}
        .pm:hover{background:rgba(255,255,255,.08)}
        @keyframes fu{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        .fu{animation:fu .35s ease forwards}
        .lbl{font-size:.65rem;color:rgba(255,255,255,.4);text-transform:uppercase;letter-spacing:.08em;margin-bottom:6px}
      `}</style>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#dc2626,#991b1b)', padding: '32px 24px 28px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 20% 50%,rgba(255,255,255,.08),transparent 60%)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: '.7rem', fontWeight: 600, letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,.7)', marginBottom: 6 }}>Abstrakt Marketing Group</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#fff', letterSpacing: '-.02em' }}>Enterprise Pricing Calculator</div>
        </div>
      </div>

      <div style={{ maxWidth: 540, margin: '0 auto', padding: '24px 20px 40px' }}>

        {/* Term Toggle */}
        <div style={{ display: 'flex', gap: 6, background: 'rgba(255,255,255,.03)', padding: 6, borderRadius: 14, border: '1px solid rgba(255,255,255,.06)', marginBottom: 28 }}>
          {['13','7','45'].map(t => (
            <button key={t} className={`tb ${term===t?'on':'off'}`} onClick={() => setTerm(t)}>{termLabels[t]}</button>
          ))}
        </div>

        {/* Program Selector */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <span style={{ fontSize: '.75rem', color: 'rgba(255,255,255,.5)', textTransform: 'uppercase', letterSpacing: '.1em' }}>Total Programs</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button className="pm" onClick={() => setPrograms(p => Math.max(3, p-1))}>−</button>
            <input type="number" min={3} max={100} value={programs} onChange={e => { const v=parseInt(e.target.value); if(!isNaN(v)&&v>=3&&v<=100) setPrograms(v); }} className="pi" />
            <button className="pm" onClick={() => setPrograms(p => Math.min(100, p+1))}>+</button>
          </div>
        </div>

        {/* Hero Price */}
        <div className="fu" key={`${programs}-${term}`} style={{ textAlign: 'center', padding: '28px 0', marginBottom: 24, borderBottom: '1px solid rgba(255,255,255,.06)' }}>
          <div style={{ fontSize: '.7rem', color: 'rgba(255,255,255,.4)', textTransform: 'uppercase', letterSpacing: '.12em', marginBottom: 8 }}>Monthly Investment</div>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '3.2rem', fontWeight: 700, background: 'linear-gradient(135deg,#34d399,#6ee7b7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            {fmt(monthly)}
          </div>
        </div>

        {/* Cost Breakdown */}
        <div style={{ background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.06)', borderRadius: 14, padding: 20, marginBottom: 24 }}>
          <div style={{ fontSize: '.7rem', color: 'rgba(255,255,255,.4)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 14 }}>Cost Breakdown</div>
          <div className="sr">
            <span style={{ color: 'rgba(255,255,255,.6)' }}>Enterprise Base (3 Programs)</span>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 500, color: '#e8e8ed' }}>{fmt(baseCost)}</span>
          </div>
          {extra > 0 && (
            <div className="sr">
              <span style={{ color: 'rgba(255,255,255,.6)', fontSize: '.9rem' }}>+ {extra} Add-On{extra>1?'s':''} @ {fmt(addOnCost)}/ea</span>
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 500, color: '#e8e8ed' }}>{fmt(extraCost)}</span>
            </div>
          )}
          <div className="sr" style={{ borderTop: '2px solid rgba(255,255,255,.08)', marginTop: 8, paddingTop: 14 }}>
            <span style={{ color: 'rgba(255,255,255,.8)', fontWeight: 600 }}>Monthly Total</span>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, color: '#34d399', fontSize: '1.15rem' }}>{fmt(monthly)}</span>
          </div>
        </div>

        {/* Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
          <div className="sc">
            <div className="lbl">Monthly Dials</div>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '1.5rem', fontWeight: 700, color: '#e8e8ed' }}>{dials.toLocaleString()}</div>
          </div>
          <div className="sc">
            <div className="lbl">Monthly Letters</div>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '1.5rem', fontWeight: 700, color: '#e8e8ed' }}>{letters.toLocaleString()}</div>
          </div>
          <div className="sc">
            <div className="lbl">Annual Investment</div>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '1.3rem', fontWeight: 700, color: '#e8e8ed' }}>{fmtW(annual)}</div>
          </div>
          <div className="sc">
            <div className="lbl">{term==='45' ? 'Month-to-Month' : `${term}-Mo Contract`}</div>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '1.3rem', fontWeight: 700, color: '#e8e8ed' }}>{term==='45' ? 'Flexible' : fmtW(contractVal)}</div>
          </div>
        </div>

        {/* Reference Table */}
        <div style={{ background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.06)', borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ padding: '16px 16px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '.7rem', color: 'rgba(255,255,255,.4)', textTransform: 'uppercase', letterSpacing: '.1em' }}>Full Pricing — {termLabels[term]}</div>
            <input type="text" placeholder="Jump to #..." value={tableSearch} onChange={e => setTableSearch(e.target.value)} className="si" style={{ width: 130 }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '55px 1fr 1fr 1fr 1fr', padding: '8px 16px', fontSize: '.6rem', color: 'rgba(255,255,255,.35)', textTransform: 'uppercase', letterSpacing: '.08em', borderBottom: '1px solid rgba(255,255,255,.06)' }}>
            <span>Prog</span><span>Monthly</span><span>Dials</span><span>Letters</span><span>Annual</span>
          </div>
          <div style={{ maxHeight: 400, overflowY: 'auto' }}>
            {rows.map(i => {
              const ex = Math.max(0, i-3);
              const mo = bases[term] + ex * perProgram[term];
              const d = i * dialsPerProgram;
              const l = i * lettersPerProgram;
              const a = mo * 12;
              const on = i === programs;
              return (
                <div key={i} className={`rr ${on?'on':''}`} onClick={() => setPrograms(i)}
                  style={{ fontFamily: "'JetBrains Mono',monospace", color: on ? '#f87171' : 'rgba(255,255,255,.5)' }}>
                  <span style={{ fontWeight: on?700:400 }}>{i}</span>
                  <span>{fmt(mo)}</span>
                  <span>{d.toLocaleString()}</span>
                  <span>{l.toLocaleString()}</span>
                  <span>{fmtW(a)}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

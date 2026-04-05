import { useState, useEffect } from 'react';

interface Props {
  requiredAge: number;
  productName: string;
  accent?: string;
  accentDark?: string;
  accentText?: string;
}

export default function AgeCalculator({
  requiredAge,
  productName,
  accent = '#efcfe3',
  accentDark = '#df7396',
  accentText = '#6b2d4a',
}: Props) {
  const [dob, setDob] = useState('');
  const [result, setResult] = useState<boolean | null>(null);
  const [currentDate, setCurrentDate] = useState<Date | null>(null);

  useEffect(() => { setCurrentDate(new Date()); }, []);

  if (!currentDate) return null;

  const requiredDate = new Date(currentDate);
  requiredDate.setFullYear(currentDate.getFullYear() - requiredAge);

  const cutoffDateStr = [
    String(requiredDate.getDate()).padStart(2, '0'),
    String(requiredDate.getMonth() + 1).padStart(2, '0'),
    requiredDate.getFullYear(),
  ].join('-');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dob) return;
    const dobDate = new Date(dob); dobDate.setHours(0, 0, 0, 0);
    const reqDate = new Date(requiredDate); reqDate.setHours(0, 0, 0, 0);
    setResult(dobDate.getTime() <= reqDate.getTime());
  };

  const f = "'Fraunces', serif";
  const s = "'DM Sans', sans-serif";

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%' }}>

      {/* ── Group 1: product + age ── */}
      <div>
        <p style={{ fontFamily: f, fontSize: 'clamp(2rem, 8vw, 3.5rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1, color: accentDark, margin: '0 0 0.3rem' }}>
          {productName}
        </p>
        <p style={{ fontFamily: f, fontSize: 'clamp(6.5rem, 30vw, 10rem)', fontWeight: 900, lineHeight: 0.85, letterSpacing: '-0.05em', color: accentDark, margin: 0 }}>
          {requiredAge}
        </p>
      </div>

      {/* ── Group 2: cutoff label + date ── */}
      <div>
        <p style={{ fontFamily: s, fontSize: 'clamp(1rem, 4vw, 1.3rem)', fontWeight: 700, color: accentDark, margin: '0 0 0.3rem' }}>
          Born on or before:
        </p>
        <p style={{ fontFamily: f, fontSize: 'clamp(2.8rem, 11vw, 5.5rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, color: accentDark, margin: 0, whiteSpace: 'nowrap' }}>
          {cutoffDateStr}
        </p>
      </div>

      {/* ── Group 3: form + result ── */}
      <div style={{ width: '100%' }}>
        <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <label htmlFor="dob" style={{ fontFamily: s, fontSize: 'clamp(1rem, 4vw, 1.3rem)', fontWeight: 700, color: accentDark }}>
            Actual D.O.B.
          </label>
          <input
            type="date"
            id="dob"
            value={dob}
            onChange={(e) => { setDob(e.target.value); setResult(null); }}
            style={{ padding: '0.85rem 1rem', fontSize: '1.25rem', fontFamily: s, fontWeight: 700, border: `1.5px solid ${accentDark}45`, borderRadius: '10px', background: 'transparent', color: dob ? accentDark : `${accentDark}60`, outline: 'none', width: '100%', textAlign: 'center', boxSizing: 'border-box' }}
            required
          />
          <button
            type="submit"
            style={{ marginTop: '0.6rem', padding: '1.1rem', fontFamily: f, fontSize: '1.6rem', fontWeight: 900, letterSpacing: '-0.02em', backgroundColor: accentDark, color: accent, border: 'none', borderRadius: '12px', cursor: 'pointer', width: '100%' }}
            onMouseDown={(e) => { e.currentTarget.style.opacity = '0.82'; }}
            onMouseUp={(e) => { e.currentTarget.style.opacity = '1'; }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
          >
            Check
          </button>
        </form>

        {result !== null && (
          <p style={{ fontFamily: f, fontSize: 'clamp(3.5rem, 15vw, 6rem)', fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 1, color: accentDark, margin: '1.5rem 0 0', animation: 'popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}>
            {result ? 'Sell it.' : 'Too young.'}
          </p>
        )}
      </div>

      <style>{`
        @keyframes popIn {
          0%   { transform: scale(0.88); opacity: 0; }
          100% { transform: scale(1);    opacity: 1; }
        }
        input[type="date"]::-webkit-calendar-picker-indicator { opacity: 0.4; }
      `}</style>
    </div>
  );
}

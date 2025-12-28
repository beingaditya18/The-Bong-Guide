import React, { useState, useMemo } from 'react';

const KOLKATA_DB = {
  SLANG: {
    lyadh: 'The divine state of Bengali procrastination. Best practiced between 2 PM - 4 PM.',
    phuchka: "Superior to Pani Puri — sacred street snack. Do not argue with a Dada about this.",
    aanteel: 'Intellectual energy; high-level adda encouraged with tea and biscuits.',
    adda: 'A prolonged, charming conversation usually over tea. Time disappears.'
  },
  BIRYANI_RULES: {
    hasPotato: 'Accepted: Classic Kolkata biryani with aloo. You may proceed to eat like a local.',
    noPotato: "Rejected: Without aloo this is not Kolkata-style biryani. Please rethink your life choices."
  },
  LYADH_HOURS: { start: 14, end: 16 } // 2 PM - 4 PM
};

function useIsLyadhHour() {
  const now = new Date();
  const hour = now.getHours();
  return hour >= KOLKATA_DB.LYADH_HOURS.start && hour < KOLKATA_DB.LYADH_HOURS.end;
}

export default function App() {
  const [slangQuery, setSlangQuery] = useState('');
  const [task, setTask] = useState('');
  const [lyadhResult, setLyadhResult] = useState(null);
  const [hasPotato, setHasPotato] = useState(false);

  const isLyadhNow = useIsLyadhHour();

  const evaluateLyadh = () => {
    const normalized = (task || '').toLowerCase();
    const restfulKeywords = ['nap', 'sleep', 'tea', 'adda', 'chill', 'lyadh', 'rest', 'phuchka'];
    const activeKeywords = ['run', 'work', 'market', 'urgent', 'bank', 'office', 'shop', 'commute'];

    // If current time is Lyadh hours, prefer Lyadh-approved for most non-urgent tasks
    const containsRest = restfulKeywords.some(k => normalized.includes(k));
    const containsActive = activeKeywords.some(k => normalized.includes(k));

    let verdict = { approved: false, reason: '' };

    if (!task || task.trim().length === 0) {
      verdict = { approved: false, reason: 'No task given — try entering something.' };
    } else if (containsActive && !isLyadhNow) {
      verdict = { approved: false, reason: 'This looks urgent — not Lyadh-approved.' };
    } else if (containsRest) {
      verdict = { approved: true, reason: "Lyadh-approved: Embrace the chill, Dada." };
    } else if (isLyadhNow && !containsActive) {
      verdict = { approved: true, reason: 'It is Lyadh hours — local custom favors rest now.' };
    } else {
      verdict = { approved: false, reason: 'Not particularly Lyadh-ish — proceed if necessary.' };
    }

    setLyadhResult(verdict);
  };

  const slangResult = useMemo(() => {
    if (!slangQuery) return '';
    const q = slangQuery.trim().toLowerCase();
    return KOLKATA_DB.SLANG[q] || 'That one is either very niche or invented by a Dada at adda.';
  }, [slangQuery]);

  return (
    <div className="min-h-screen kolkata-root p-6 md:p-12 flex items-center">
      <div className="mx-auto w-full max-w-5xl bg-white shadow-xl rounded-2xl border-2" style={{ borderColor: 'var(--terracotta)' }}>
        <header className="px-8 py-8 border-b" style={{ borderColor: 'rgba(139,69,19,0.12)' }}>
          <h1 className="text-4xl font-extrabold tracking-tight" style={{ color: 'var(--terracotta)' }}>Kolkata Local Guide</h1>
          <p className="mt-2 text-sm text-muted-foreground" style={{ color: 'var(--muted)' }}>A high-end, locally-tuned dashboard — Lyadh vibes included.</p>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
          {/* Left column: Info / Slang */}
          <section className="md:col-span-1 space-y-4">
            <div className="rounded-lg p-5" style={{ backgroundColor: 'var(--vintage-cream)', border: '1px solid rgba(139,69,19,0.08)' }}>
              <h2 className="font-semibold text-lg" style={{ color: 'var(--accent-dark)' }}>Cultural Snapshot</h2>
              <ul className="mt-3 text-sm text-[14px]" style={{ color: 'var(--muted)' }}>
                <li>Slang: <strong>Lyadh</strong>, <strong>Phuchka</strong>, <strong>Aanteel</strong></li>
                <li>Rule: Kolkata biryani must include <strong>aloo (potato)</strong>.</li>
                <li>Lyadh hours: 2 PM - 4 PM (shops often close).</li>
                <li>Transport: Yellow Ambassador taxis; Metro is the lifeline.</li>
              </ul>
            </div>

            <div className="rounded-lg p-5 bg-white border" style={{ borderColor: 'rgba(139,69,19,0.06)' }}>
              <h3 className="font-semibold">Slang Decoder</h3>
              <input
                className="mt-3 w-full p-2 border rounded focus:outline-none"
                placeholder="Try: Lyadh, Phuchka, Aanteel"
                onChange={(e) => setSlangQuery(e.target.value)}
                value={slangQuery}
              />
              <div className="mt-3 text-sm" style={{ color: 'var(--muted)' }}>{slangResult || 'Waiting for input...'}</div>
            </div>
          </section>

          {/* Middle: Lyadh Calculator */}
          <section className="md:col-span-1 rounded-lg p-6 flex flex-col justify-between" style={{ backgroundColor: 'var(--vintage-cream)', border: '1px solid rgba(139,69,19,0.06)' }}>
            <div>
              <h3 className="text-xl font-semibold" style={{ color: 'var(--terracotta)' }}>Lyadh Calculator</h3>
              <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>Enter a task and the guide will tell you whether it's Lyadh-approved.</p>

              <input
                className="mt-4 w-full p-3 border rounded shadow-sm"
                placeholder="e.g. Go to market, Take a nap, Join adda"
                value={task}
                onChange={(e) => setTask(e.target.value)}
              />
              <div className="mt-4 flex gap-3">
                <button onClick={evaluateLyadh} className="px-4 py-2 rounded" style={{ backgroundColor: 'var(--terracotta)', color: 'white' }}>Evaluate</button>
                <button onClick={() => { setTask(''); setLyadhResult(null); }} className="px-4 py-2 rounded border" style={{ borderColor: 'var(--terracotta)' }}>Reset</button>
              </div>
            </div>

            <div className="mt-4">
              {lyadhResult && (
                <div className="rounded-md p-4 font-medium" style={{ backgroundColor: lyadhResult.approved ? 'rgba(72,187,120,0.08)' : 'rgba(255,99,71,0.06)', color: lyadhResult.approved ? '#166534' : '#7f1d1d' }}>
                  <div className="text-sm">{lyadhResult.reason}</div>
                  <div className="mt-1 text-xs" style={{ color: 'var(--muted)' }}>{isLyadhNow ? 'Note: Shops may close during Lyadh hours (2–4 PM).' : 'Outside Lyadh hours.'}</div>
                </div>
              )}
            </div>
          </section>

          {/* Right: Biryani Validator */}
          <section className="md:col-span-1 rounded-lg p-6 border" style={{ borderColor: 'rgba(139,69,19,0.06)' }}>
            <h3 className="text-xl font-semibold" style={{ color: 'var(--terracotta)' }}>Biryani Validator</h3>
            <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>We reject any biryani without potato — local rule, hardcoded.</p>

            <div className="mt-4">
              <label className="flex items-center gap-3">
                <input type="checkbox" checked={hasPotato} onChange={(e) => setHasPotato(e.target.checked)} />
                <span className="text-sm">Contains aloo (potato)</span>
              </label>

              <div className="mt-4">
                <div className="rounded p-3 font-medium text-center" style={{ backgroundColor: hasPotato ? 'rgba(139,69,19,0.06)' : 'rgba(0,0,0,0.03)', color: hasPotato ? 'var(--accent-dark)' : '#7a2b2b' }}>
                  {hasPotato ? KOLKATA_DB.BIRYANI_RULES.hasPotato : KOLKATA_DB.BIRYANI_RULES.noPotato}
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="px-8 py-6 text-sm text-center" style={{ color: 'var(--muted)', borderTop: '1px solid rgba(139,69,19,0.04)' }}>
          Cultural context hardcoded from local product file. Lyadh hours (2–4 PM) respected.
        </footer>
      </div>
    </div>
  );
}
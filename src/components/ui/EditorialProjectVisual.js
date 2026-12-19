import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  MessageCircle,
  Plus,
  Minus,
  Check,
  ArrowRight,
  Sun,
  Moon,
} from 'lucide-react';

export function EditorialProjectVisual({ slug, dark = false }) {
  if (slug === 'logistics-platform') return <LogisticsTopology dark={dark} />;
  if (slug === 'campus-management-erp') return <CampusErpLab dark={dark} />;
  if (slug === 'agriculture-ecommerce') return <AgriCommerceDemo dark={dark} />;
  return <AuraUiPlayground dark={dark} />;
}

/* =========================================================================
   01. MULTI-ROLE LOGISTICS — Interactive Dispatch Topology Flow
   ========================================================================= */
function LogisticsTopology({ dark }) {
  const [role, setRole] = useState('super-admin');

  const roles = {
    'consignor': {
      label: 'Consignor',
      surface: 'Web + React Native CLI',
      summary: 'Places cargo orders, selects assigned transporters, and tracks live shipment milestones.',
      activeNode: 0,
      stats: [
        { k: 'Flow', v: 'Order → Assign' },
        { k: 'Surfaces', v: 'Web & Mobile' },
      ],
      highlight: 'Order Placement & Live Tracking',
    },
    'super-admin': {
      label: 'Super Admin',
      surface: 'React.js Web Panel',
      summary: 'Governs orders, companies, users, offers, subscription plans, and coupon rules from one command panel.',
      activeNode: 1,
      stats: [
        { k: 'Panels', v: '3 Web + 2 Apps' },
        { k: 'On-Time SLA', v: '99.4%' },
      ],
      highlight: 'Centralized Freight & Plan Governance',
    },
    'transporter': {
      label: 'Transporter',
      surface: 'React Native CLI (Bare)',
      summary: 'Accepts freight requests and updates pickup, transit, and proof-of-delivery end-to-end.',
      activeNode: 2,
      stats: [
        { k: 'Workflow', v: 'Bare CLI' },
        { k: 'State', v: 'Redux Toolkit' },
      ],
      highlight: 'Carrier Dispatch & Delivery Execution',
    },
  };

  const nodes = [
    { id: 'consignor', step: '01', name: 'CONSIGNOR', sub: 'Book & Assign' },
    { id: 'super-admin', step: '02', name: 'SUPER ADMIN', sub: 'Approve & Govern' },
    { id: 'transporter', step: '03', name: 'TRANSPORTER', sub: 'Accept & Deliver' },
  ];

  const current = roles[role];
  const shell = dark ? 'border-ivory/20 bg-ink-soft text-ivory' : 'border-ink/20 bg-paper text-ink';
  const rule = dark ? 'border-ivory/15' : 'border-ink/15';
  const muted = dark ? 'text-stone-light' : 'text-stone';

  return (
    <div className={`w-full select-none border ${shell}`} data-cursor="TOPOLOGY">
      {/* Header */}
      <div className={`flex flex-wrap items-center justify-between gap-3 border-b ${rule} px-5 py-3.5`}>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
          <span className="mr-2 inline-block h-2 w-2 bg-vermilion" />
          LOGISTICS / ROLE FLOW TOPOLOGY
        </span>
        <span className={`font-mono text-[9px] uppercase tracking-[0.18em] ${muted}`}>
          CLICK ANY NODE TO INSPECT
        </span>
      </div>

      {/* Connected Node Diagram */}
      <div className="p-5 sm:p-7">
        <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-3 sm:gap-2">
          {nodes.map((node, i) => {
            const isActive = node.id === role;
            return (
              <div key={node.id} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRole(node.id)}
                  className={`relative flex h-full w-full flex-col justify-between border p-4 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-vermilion bg-vermilion text-ivory'
                      : dark
                        ? 'border-ivory/20 bg-ink hover:border-ivory/50'
                        : 'border-ink/20 bg-ivory hover:border-ink/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-[10px] tracking-[0.18em] ${isActive ? 'text-ivory/80' : muted}`}>
                      NODE {node.step}
                    </span>
                    <span className={`h-2 w-2 ${isActive ? 'bg-ivory' : 'bg-vermilion'}`} />
                  </div>
                  <div className="mt-5">
                    <p className="font-display text-2xl uppercase leading-none tracking-tight sm:text-xl xl:text-2xl">
                      {node.name}
                    </p>
                    <p className={`mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] ${isActive ? 'text-ivory/85' : muted}`}>
                      {node.sub}
                    </p>
                  </div>
                </button>
                {i < nodes.length - 1 && (
                  <ArrowRight className={`hidden h-4 w-4 shrink-0 sm:block ${muted}`} />
                )}
              </div>
            );
          })}
        </div>

        {/* Active Role Inspection Strip */}
        <AnimatePresence mode="wait">
          <motion.div
            key={role}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.19, 1, 0.22, 1] }}
            className={`mt-6 border-t ${rule} pt-6`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-vermilion">
                  {current.surface}
                </p>
                <h4 className="mt-1 font-grotesk text-xl font-bold sm:text-2xl">
                  {current.highlight}
                </h4>
              </div>
              <div className="flex gap-6">
                {current.stats.map((s) => (
                  <div key={s.k} className="text-right">
                    <span className={`block font-mono text-[9px] uppercase tracking-[0.16em] ${muted}`}>
                      {s.k}
                    </span>
                    <span className="font-display text-xl uppercase text-vermilion sm:text-2xl">
                      {s.v}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <p className={`mt-3 max-w-xl text-xs leading-relaxed sm:text-sm ${muted}`}>
              {current.summary}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Wireframe Scale Bar */}
      <div className={`grid grid-cols-3 border-t ${rule} font-mono text-[9px] uppercase tracking-[0.16em] ${muted}`}>
        <div className={`px-4 py-2.5 ${role === 'consignor' ? 'text-vermilion font-semibold' : ''}`}>
          01 / CONSIGNOR
        </div>
        <div className={`border-l ${rule} px-4 py-2.5 ${role === 'super-admin' ? 'text-vermilion font-semibold' : ''}`}>
          02 / ADMIN
        </div>
        <div className={`border-l ${rule} px-4 py-2.5 ${role === 'transporter' ? 'text-vermilion font-semibold' : ''}`}>
          03 / TRANSPORTER
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   02. CAMPUS MANAGEMENT ERP — Timetable Matrix + Interactive Social Feed
   ========================================================================= */
function CampusErpLab({ dark }) {
  const [view, setView] = useState('timetable');
  const [selectedSlot, setSelectedSlot] = useState('P2');
  const [liked, setLiked] = useState(false);

  const periods = [
    { id: 'P1', time: '09:00', subject: 'Data Structures', status: 'MARKED', attendance: '58/60' },
    { id: 'P2', time: '10:00', subject: 'Web Engineering', status: 'ACTIVE', attendance: '55/60' },
    { id: 'P3', time: '11:15', subject: 'Database Systems', status: 'UPCOMING', attendance: '—' },
    { id: 'P4', time: '12:15', subject: 'Software Arch', status: 'UPCOMING', attendance: '—' },
  ];

  const activePeriod = periods.find((p) => p.id === selectedSlot) || periods[0];
  const shell = dark ? 'border-ivory/20 bg-ink-soft text-ivory' : 'border-ink/20 bg-paper text-ink';
  const rule = dark ? 'border-ivory/15' : 'border-ink/15';
  const muted = dark ? 'text-stone-light' : 'text-stone';

  return (
    <div className={`w-full select-none border ${shell}`} data-cursor="INTERACT">
      {/* Header Switcher */}
      <div className={`flex flex-wrap items-center justify-between gap-2 border-b ${rule} px-5 py-3`}>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
          <span className="mr-2 inline-block h-2 w-2 bg-volt" />
          CAMPUS ERP / LIVE PREVIEW
        </span>
        <div className={`flex border ${rule}`}>
          {[
            { id: 'timetable', label: 'Timetable' },
            { id: 'feed', label: 'Expo Feed' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setView(tab.id)}
              className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                view === tab.id ? 'bg-vermilion text-ivory' : `${muted} hover:text-vermilion`
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-[290px] p-5 sm:p-7">
        <AnimatePresence mode="wait">
          {view === 'timetable' ? (
            <motion.div
              key="timetable"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className={`font-mono text-[10px] uppercase tracking-[0.18em] ${muted}`}>
                    PERIOD ATTENDANCE MATRIX
                  </p>
                  <h4 className="mt-1 font-grotesk text-xl font-bold">
                    {activePeriod.subject}
                  </h4>
                </div>
                <span className="font-display text-3xl text-vermilion">
                  {activePeriod.attendance}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {periods.map((p) => {
                  const isSel = p.id === selectedSlot;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedSlot(p.id)}
                      className={`border p-3 text-left transition-colors ${
                        isSel
                          ? 'border-vermilion bg-vermilion text-ivory'
                          : dark
                            ? 'border-ivory/20 bg-ink hover:border-ivory/50'
                            : 'border-ink/20 bg-ivory hover:border-ink/60'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em]">
                        <span>{p.id}</span>
                        <span className={isSel ? 'text-ivory/80' : muted}>{p.time}</span>
                      </div>
                      <p className="mt-3 font-grotesk text-xs font-bold leading-tight">
                        {p.subject}
                      </p>
                      <p className={`mt-2 font-mono text-[9px] uppercase ${isSel ? 'text-ivory' : muted}`}>
                        [{p.status}]
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className={`flex flex-wrap items-center justify-between gap-3 border-t ${rule} pt-4 font-mono text-[10px] uppercase tracking-[0.16em] ${muted}`}>
                <span>4,500+ CAMPUS USERS</span>
                <span>&lt;200MS SYNC</span>
                <span>REACT NATIVE (EXPO)</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="feed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mx-auto max-w-sm border border-current/20"
            >
              <div className={`flex items-center justify-between border-b ${rule} px-4 py-2.5`}>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center bg-vermilion font-mono text-[10px] font-bold text-ivory">
                    CS
                  </span>
                  <span className="font-grotesk text-xs font-bold">Faculty · Unit 04 Update</span>
                </div>
                <span className={`font-mono text-[9px] uppercase ${muted}`}>EXPO APP</span>
              </div>

              <div className={`px-4 py-5 ${dark ? 'bg-ink' : 'bg-ivory'}`}>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-vermilion">
                  CURRICULUM ANNOUNCEMENT
                </p>
                <p className="mt-2 font-grotesk text-sm font-semibold leading-snug">
                  Unit 04 — React State &amp; REST API integration slides are now published for today&apos;s lab session.
                </p>
              </div>

              <div className={`flex items-center justify-between border-t ${rule} px-4 py-2.5`}>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setLiked((v) => !v)}
                    className={`inline-flex items-center gap-1.5 font-mono text-xs transition-colors ${
                      liked ? 'text-vermilion font-bold' : muted
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${liked ? 'fill-vermilion' : ''}`} />
                    <span className="tabular-nums">{liked ? 43 : 42}</span>
                  </button>
                  <span className={`inline-flex items-center gap-1.5 font-mono text-xs ${muted}`}>
                    <MessageCircle className="h-4 w-4" />
                    <span>12</span>
                  </span>
                </div>
                <span className={`font-mono text-[9px] uppercase ${muted}`}>
                  TAP HEART
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* =========================================================================
   03. AGRICULTURE E-COMMERCE — Interactive Storefront Cart + Stock Table
   ========================================================================= */
function AgriCommerceDemo({ dark }) {
  const [mode, setMode] = useState('storefront');
  const [qty, setQty] = useState({ seeds: 1, soil: 0 });
  const [stockToggle, setStockToggle] = useState({ seeds: true, soil: true, drip: false });

  const totalItems = qty.seeds + qty.soil;
  const shell = dark ? 'border-ivory/20 bg-ink-soft text-ivory' : 'border-ink/20 bg-paper text-ink';
  const rule = dark ? 'border-ivory/15' : 'border-ink/15';
  const muted = dark ? 'text-stone-light' : 'text-stone';

  const items = [
    { key: 'seeds', code: 'SKU-104', name: 'Hybrid Crop Seeds', spec: 'Next.js SSR Catalog' },
    { key: 'soil', code: 'SKU-218', name: 'Organic Soil Nutrients', spec: 'Direct Checkout Flow' },
  ];

  return (
    <div className={`w-full select-none border ${shell}`} data-cursor="STORE">
      <div className={`flex flex-wrap items-center justify-between gap-2 border-b ${rule} px-5 py-3`}>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
          <span className="mr-2 inline-block h-2 w-2 bg-vermilion" />
          AGRI-COMMERCE / {mode === 'storefront' ? `CART (${totalItems})` : 'INVENTORY ADMIN'}
        </span>
        <div className={`flex border ${rule}`}>
          {['storefront', 'admin'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                mode === m ? 'bg-ink text-ivory' : `${muted} hover:text-vermilion`
              }`}
            >
              {m === 'storefront' ? 'Storefront' : 'Admin Stock'}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-[290px] p-5 sm:p-7">
        <AnimatePresence mode="wait">
          {mode === 'storefront' ? (
            <motion.div
              key="storefront"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className={`flex flex-col justify-between border ${rule} ${dark ? 'bg-ink' : 'bg-ivory'} p-4`}
                  >
                    <div>
                      <span className={`font-mono text-[9px] uppercase tracking-[0.18em] ${muted}`}>
                        {item.code}
                      </span>
                      <p className="mt-2 font-grotesk text-base font-bold leading-snug">
                        {item.name}
                      </p>
                      <p className={`mt-1 font-mono text-[10px] ${muted}`}>{item.spec}</p>
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-vermilion">
                        QTY: {qty[item.key]}
                      </span>
                      <div className={`flex items-center border ${rule}`}>
                        <button
                          type="button"
                          aria-label={`Remove ${item.name}`}
                          onClick={() =>
                            setQty((prev) => ({
                              ...prev,
                              [item.key]: Math.max(0, prev[item.key] - 1),
                            }))
                          }
                          className="p-2 hover:bg-vermilion hover:text-ivory"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Add ${item.name}`}
                          onClick={() =>
                            setQty((prev) => ({ ...prev, [item.key]: prev[item.key] + 1 }))
                          }
                          className={`border-l ${rule} p-2 hover:bg-vermilion hover:text-ivory`}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className={`grid grid-cols-3 border-y ${rule} py-3`}>
                <div>
                  <span className={`block font-mono text-[9px] uppercase ${muted}`}>SKUs</span>
                  <span className="font-display text-2xl text-vermilion">250+</span>
                </div>
                <div className={`border-l ${rule} pl-4`}>
                  <span className={`block font-mono text-[9px] uppercase ${muted}`}>Lighthouse</span>
                  <span className="font-display text-2xl">98/100</span>
                </div>
                <div className={`border-l ${rule} pl-4`}>
                  <span className={`block font-mono text-[9px] uppercase ${muted}`}>Avg Load</span>
                  <span className="font-display text-2xl">0.8S</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="admin"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className={`divide-y ${rule} border-y ${rule}`}
            >
              {[
                { key: 'seeds', label: 'Hybrid Crop Seeds', sku: 'SKU-104' },
                { key: 'soil', label: 'Organic Soil Nutrients', sku: 'SKU-218' },
                { key: 'drip', label: 'Drip Irrigation Kits', sku: 'SKU-309' },
              ].map((row) => {
                const inStock = stockToggle[row.key];
                return (
                  <div key={row.key} className="flex items-center justify-between gap-4 py-4">
                    <div>
                      <p className="font-grotesk text-sm font-bold">{row.label}</p>
                      <p className={`font-mono text-[10px] ${muted}`}>{row.sku}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setStockToggle((prev) => ({ ...prev, [row.key]: !prev[row.key] }))
                      }
                      className={`border px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                        inStock
                          ? 'border-vermilion bg-vermilion text-ivory'
                          : `${rule} ${muted}`
                      }`}
                    >
                      {inStock ? 'IN STOCK' : 'RESTOCK'}
                    </button>
                  </div>
                );
              })}
              <p className={`py-3 font-mono text-[9px] uppercase tracking-[0.18em] ${muted}`}>
                CLICK STATUS BUTTONS TO TOGGLE INVENTORY
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* =========================================================================
   04. AURA UI DESIGN SYSTEM — Live Theme Token & Component Playground
   ========================================================================= */
function AuraUiPlayground() {
  const [tokenTheme, setTokenTheme] = useState('dark');
  const [pressed, setPressed] = useState(false);

  const isDark = tokenTheme === 'dark';

  return (
    <div
      className={`w-full select-none border transition-colors duration-300 ${
        isDark ? 'border-ivory/20 bg-ink text-ivory' : 'border-ink/25 bg-ivory text-ink'
      }`}
      data-cursor="TOKENS"
    >
      {/* Token Bar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3 ${
          isDark ? 'border-ivory/15' : 'border-ink/15'
        }`}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
          AURA UI / LIVE TOKEN PLAYGROUND
        </span>
        <button
          type="button"
          onClick={() => setTokenTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
            isDark
              ? 'border-ivory/25 hover:bg-ivory hover:text-ink'
              : 'border-ink/25 hover:bg-ink hover:text-ivory'
          }`}
        >
          {isDark ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
          <span>{isDark ? 'LIGHT' : 'DARK'}</span>
        </button>
      </div>

      <div className="min-h-[290px] space-y-6 p-5 sm:p-7">
        {/* Swatches */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { name: '--surface', hex: isDark ? '#111110' : '#F4F1EA', bg: isDark ? 'bg-ink-soft border-ivory/20' : 'bg-paper border-ink/20' },
            { name: '--accent', hex: '#FF4D00', bg: 'bg-vermilion border-vermilion' },
            { name: '--contrast', hex: isDark ? '#F4F1EA' : '#111110', bg: isDark ? 'bg-ivory border-ivory' : 'bg-ink border-ink' },
          ].map((sw) => (
            <div key={sw.name} className={`border ${isDark ? 'border-ivory/15' : 'border-ink/15'}`}>
              <div className={`h-14 w-full border-b ${sw.bg}`} />
              <div className="p-2 font-mono text-[9px] uppercase tracking-[0.12em]">
                <span className="block font-semibold">{sw.name}</span>
                <span className="opacity-65">{sw.hex}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Primitive Demo */}
        <div
          className={`flex flex-wrap items-center justify-between gap-4 border p-4 ${
            isDark ? 'border-ivory/15 bg-ink-soft' : 'border-ink/15 bg-paper'
          }`}
        >
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-vermilion">
              25+ PRIMITIVES · WCAG AA · &lt;18KB
            </p>
            <p className="mt-1 font-grotesk text-sm font-bold">
              Zero-flash CSS variable contract
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPressed((p) => !p)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] transition-all ${
              pressed
                ? 'bg-volt text-ink'
                : 'bg-vermilion text-ivory hover:opacity-90'
            }`}
          >
            {pressed ? <Check className="h-3.5 w-3.5" /> : null}
            <span>{pressed ? 'STATE: ACTIVE' : 'TEST TRIGGER'}</span>
          </button>
        </div>

        <p className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-65">
          {`--theme-mode: "${tokenTheme}";  --motion-fps: 60;  --shift: 0.00;`}
        </p>
      </div>
    </div>
  );
}

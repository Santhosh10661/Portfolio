import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const previewConfigs = {
  'logistics-platform': {
    code: 'SYS / LOGISTICS-01',
    accent: 'bg-vermilion',
    tabs: [
      {
        id: 'super-admin',
        label: 'Super Admin',
        platform: 'Web Admin Panel',
        headline: 'Centralized Freight & Plan Governance',
        metrics: [
          { k: 'Web Panels', v: '03' },
          { k: 'On-Time SLA', v: '99.4%' },
          { k: 'Stack', v: 'RTK + MUI' },
        ],
        rows: [
          { label: 'Order Lifecycle', state: 'MANAGED', desc: 'Approval, dispatch & status reconciliation' },
          { label: 'Companies & Users', state: 'MULTI-ROLE', desc: 'Organization onboarding & role permissions' },
          { label: 'Offers & Subscriptions', state: 'ACTIVE', desc: 'Coupons, tier plans & pricing controls' },
        ],
      },
      {
        id: 'consignor',
        label: 'Consignor',
        platform: 'Web + React Native CLI',
        headline: 'Order Placement & Live Tracking',
        metrics: [
          { k: 'Surfaces', v: 'WEB + APP' },
          { k: 'Workflow', v: 'BARE CLI' },
          { k: 'API', v: 'REST/AXIOS' },
        ],
        rows: [
          { label: 'Cargo Booking', state: 'REAL-TIME', desc: 'Place freight orders with pickup & drop specs' },
          { label: 'Transporter Assignment', state: 'ENABLED', desc: 'Select & confirm assigned carriers' },
          { label: 'Delivery Tracking', state: 'SYNCED', desc: 'End-to-end milestone status across devices' },
        ],
      },
      {
        id: 'transporter',
        label: 'Transporter',
        platform: 'React Native CLI App',
        headline: 'Carrier Dispatch & Delivery Execution',
        metrics: [
          { k: 'Apps Shipped', v: '02' },
          { k: 'OS Targets', v: 'iOS + AND' },
          { k: 'State', v: 'REDUX TK' },
        ],
        rows: [
          { label: 'Order Acceptance', state: 'INSTANT', desc: 'Accept or review incoming shipment requests' },
          { label: 'Trip Execution', state: 'GUIDED', desc: 'Update pickup, transit & completion states' },
          { label: 'Cross-Platform UI', state: 'SHIPPED', desc: 'Consistent native experience on bare workflow' },
        ],
      },
    ],
  },
  'campus-management-erp': {
    code: 'SYS / CAMPUS-ERP-02',
    accent: 'bg-ink',
    tabs: [
      {
        id: 'academic',
        label: 'Academic Web',
        platform: 'React.js Admin Modules',
        headline: 'Attendance, Timetable & Curriculum Control',
        metrics: [
          { k: 'Campus Users', v: '4,500+' },
          { k: 'Latency', v: '<200ms' },
          { k: 'UI Kit', v: 'MUI + SCSS' },
        ],
        rows: [
          { label: 'Period Attendance', state: 'LIVE', desc: 'Structured daily & period-wise tracking' },
          { label: 'Timetable Engine', state: 'SCHEDULED', desc: 'Class, faculty & period slot management' },
          { label: 'Curriculum Units', state: 'TRACKED', desc: 'Student, staff & academic module portals' },
        ],
      },
      {
        id: 'expo',
        label: 'Expo App',
        platform: 'React Native (Expo)',
        headline: 'Companion Student & Teacher Mobile App',
        metrics: [
          { k: 'Workflow', v: 'EXPO' },
          { k: 'Roles', v: 'STU + FAC' },
          { k: 'Sync', v: 'REAL-TIME' },
        ],
        rows: [
          { label: 'Quick Attendance', state: 'MOBILE', desc: 'Teachers mark period-wise presence on the go' },
          { label: 'Unit Updates', state: 'SYNCED', desc: 'Publish syllabus progress directly from class' },
          { label: 'Role Views', state: 'SCOPED', desc: 'Dedicated workflows for students & faculty' },
        ],
      },
      {
        id: 'feed',
        label: 'Social Feed',
        platform: 'Interactive Campus Stream',
        headline: 'Instagram-Style Academic Feed',
        metrics: [
          { k: 'Daily Posts', v: '120+' },
          { k: 'Engage', v: 'LIKE/CMT' },
          { k: 'State', v: 'RTK' },
        ],
        rows: [
          { label: 'Schedule Broadcasts', state: 'FEED', desc: 'Visual updates for timetable & exam notices' },
          { label: 'Faculty Posts', state: 'ACTIVE', desc: 'Share announcements & curriculum highlights' },
          { label: 'Likes & Comments', state: 'ENABLED', desc: 'Two-way student & teacher engagement' },
        ],
      },
    ],
  },
  'agriculture-ecommerce': {
    code: 'SYS / AGRI-COMMERCE-03',
    accent: 'bg-vermilion',
    tabs: [
      {
        id: 'storefront',
        label: 'Storefront',
        platform: 'Next.js (SSR)',
        headline: 'Fast Agricultural Product Discovery & Checkout',
        metrics: [
          { k: 'Catalog SKUs', v: '250+' },
          { k: 'Lighthouse', v: '98/100' },
          { k: 'Load Time', v: '0.8s' },
        ],
        rows: [
          { label: 'Product Browsing', state: 'SSR', desc: 'Categorized agricultural catalog & search' },
          { label: 'Cart & Checkout', state: 'PERSISTENT', desc: 'Smooth multi-step purchase experience' },
          { label: 'Order Tracking', state: 'LIVE', desc: 'Real-time fulfillment status for buyers' },
        ],
      },
      {
        id: 'admin',
        label: 'Admin Panel',
        platform: 'Next.js + Redux Toolkit',
        headline: 'Inventory, Offers & Order Governance',
        metrics: [
          { k: 'Styling', v: 'TAILWIND' },
          { k: 'API', v: 'REST/AXIOS' },
          { k: 'Vitals', v: 'OPTIMIZED' },
        ],
        rows: [
          { label: 'Stock Control', state: 'REAL-TIME', desc: 'Manage SKU availability & warehouse inventory' },
          { label: 'Offers Engine', state: 'CONFIG', desc: 'Create promotional pricing & seasonal deals' },
          { label: 'Order Processing', state: 'TRACKED', desc: 'User management & dispatch coordination' },
        ],
      },
    ],
  },
  'aura-design-system': {
    code: 'SYS / AURA-UI-04',
    accent: 'bg-ink',
    tabs: [
      {
        id: 'primitives',
        label: 'Primitives',
        platform: 'React + Tailwind CSS',
        headline: 'Accessible Headless Component Contracts',
        metrics: [
          { k: 'Components', v: '25+' },
          { k: 'WCAG', v: 'AA' },
          { k: 'Bundle', v: '<18kB' },
        ],
        rows: [
          { label: 'Data Tables & Modals', state: 'A11Y', desc: 'Keyboard-navigable enterprise primitives' },
          { label: 'Command Palettes', state: 'HEADLESS', desc: 'Composable focus-managed overlays' },
          { label: 'Motion Sheets', state: '60 FPS', desc: 'Spring-physics transitions via Framer Motion' },
        ],
      },
      {
        id: 'tokens',
        label: 'Tokens',
        platform: 'CSS Variables Architecture',
        headline: 'Zero-Flash Theme Token Orchestration',
        metrics: [
          { k: 'Themes', v: 'DARK/LIGHT' },
          { k: 'CLS', v: '0.00' },
          { k: 'Status', v: 'OPEN SRC' },
        ],
        rows: [
          { label: 'Color & Surface Tokens', state: 'SYNCED', desc: 'Semantic variables decoupled from components' },
          { label: 'Inline Boot Resolution', state: 'ZERO FLASH', desc: 'Instant theme hydration before paint' },
          { label: 'Strict Contracts', state: 'TYPED', desc: 'Consistent prop ergonomics across primitives' },
        ],
      },
    ],
  },
};

export function EditorialProjectVisual({ slug, dark = false }) {
  const config = previewConfigs[slug] || previewConfigs['aura-design-system'];
  const [activeId, setActiveId] = useState(config.tabs[0].id);
  const current = config.tabs.find((t) => t.id === activeId) || config.tabs[0];

  const shellClass = dark
    ? 'border-ivory/20 bg-ink-soft text-ivory'
    : 'border-ink/20 bg-paper text-ink';
  const ruleClass = dark ? 'border-ivory/15' : 'border-ink/15';
  const mutedClass = dark ? 'text-stone-light' : 'text-stone';
  const activeTabClass = dark
    ? 'bg-vermilion text-ivory'
    : 'bg-ink text-ivory';
  const idleTabClass = dark
    ? 'text-ivory/60 hover:text-ivory hover:bg-ivory/5'
    : 'text-ink/60 hover:text-ink hover:bg-ink/5';

  return (
    <div
      className={`group/plate relative w-full border ${shellClass} select-none overflow-hidden transition-colors duration-500`}
      data-cursor="EXPLORE"
    >
      {/* Top Specimen Strip */}
      <div className={`flex flex-wrap items-center justify-between gap-2 border-b ${ruleClass} px-4 py-3 sm:px-6`}>
        <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em]">
          <span className={`inline-block h-2 w-2 ${config.accent}`} />
          <span>{config.code}</span>
        </div>

        <div className={`flex flex-wrap items-center border ${ruleClass}`}>
          {config.tabs.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveId(tab.id);
                }}
                className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                  isActive ? activeTabClass : idleTabClass
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Architectural Content Plate */}
      <div className="min-h-[280px] p-5 sm:min-h-[310px] sm:p-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
            className="flex h-full flex-col justify-between gap-6"
          >
            <div>
              <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${mutedClass}`}>
                {current.platform} — INTERACTIVE SPECIMEN
              </p>
              <h4 className="mt-2 font-grotesk text-xl font-bold leading-tight tracking-tight sm:text-2xl">
                {current.headline}
              </h4>
            </div>

            {/* Sharp Metric Blocks */}
            <div className={`grid grid-cols-3 border-y ${ruleClass}`}>
              {current.metrics.map((m, i) => (
                <div
                  key={m.k}
                  className={`py-3.5 pr-3 ${i > 0 ? `border-l ${ruleClass} pl-3 sm:pl-4` : ''}`}
                >
                  <span className={`block font-mono text-[9px] uppercase tracking-[0.18em] ${mutedClass}`}>
                    {m.k}
                  </span>
                  <span className="mt-1 block font-display text-2xl uppercase leading-none text-vermilion sm:text-3xl">
                    {m.v}
                  </span>
                </div>
              ))}
            </div>

            {/* Architectural Module Rows */}
            <div className={`divide-y ${ruleClass} border-b ${ruleClass}`}>
              {current.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-start justify-between gap-4 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-grotesk font-semibold">{row.label}</span>
                    <p className={`mt-0.5 text-[11px] leading-snug ${mutedClass}`}>
                      {row.desc}
                    </p>
                  </div>
                  <span className={`shrink-0 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] ${mutedClass}`}>
                    [{row.state}]
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Notice Strip */}
      <div className={`flex items-center justify-between border-t ${ruleClass} px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] ${mutedClass} sm:px-6`}>
        <span>CLICK TABS TO SWITCH ROLE VIEW</span>
        <span>PRODUCTION ARCHITECTURE</span>
      </div>
    </div>
  );
}

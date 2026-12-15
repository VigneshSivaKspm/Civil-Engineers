import { useState } from 'react';
import { ENGINEERING_LAYERS, STRUCTURAL_LAB_NOTICE } from '../data/engineeringLayers';
import DemoNotice from './DemoNotice';

export default function StructuralLayerViewer() {
  const [activeId, setActiveId] = useState(ENGINEERING_LAYERS[1].id);
  const activeLayer =
    ENGINEERING_LAYERS.find((l) => l.id === activeId) || ENGINEERING_LAYERS[0];

  const isSelected = (id) => activeId === id;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Interactive Controls & Explanation */}
      <div className="lg:col-span-5 space-y-5">
        <div
          role="tablist"
          aria-label="Conceptual Structural Building Layers"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5"
        >
          {ENGINEERING_LAYERS.map((layer) => {
            const active = isSelected(layer.id);
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="structural-layer-detail"
                onClick={() => setActiveId(layer.id)}
                className={`w-full text-left px-4 py-3.5 rounded-[6px] border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  active
                    ? 'bg-[#10243A] border-[#10243A] text-white shadow-sm'
                    : 'bg-white border-[#D4DEE8] text-[#202C39] hover:border-[#2457F5]'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-3 h-3 rounded-full shrink-0 border border-white/40"
                    style={{ backgroundColor: layer.color }}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-mono-tech text-[11px] shrink-0 ${
                      active ? 'text-[#42C4E5]' : 'text-[#586779]'
                    }`}
                  >
                    L{layer.number}
                  </span>
                  <span className="font-heading font-semibold text-[15px] truncate">
                    {layer.title}
                  </span>
                </span>
                <span
                  className={`font-mono-tech text-[10.5px] uppercase tracking-[0.08em] shrink-0 px-2 py-0.5 rounded ${
                    active
                      ? 'bg-[#2457F5] text-white'
                      : 'bg-[#F8FAFC] text-[#586779]'
                  }`}
                >
                  {active ? 'ACTIVE' : 'VIEW'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Layer Explanation Panel */}
        <div
          id="structural-layer-detail"
          role="tabpanel"
          className="p-6 rounded-[8px] bg-white border border-[#D4DEE8] shadow-[0_10px_28px_-14px_rgba(16,36,58,0.12)]"
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.12em] text-[#2457F5]">
              LAYER {activeLayer.number} // {activeLayer.refCode}
            </span>
            <span
              className={`font-mono-tech text-[10.5px] px-2.5 py-0.5 rounded border ${activeLayer.badgeClass}`}
            >
              {activeLayer.shortLabel}
            </span>
          </div>
          <h3 className="font-heading font-semibold text-[22px] text-[#10243A]">
            {activeLayer.title}
          </h3>
          <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#202C39]">
            {activeLayer.description}
          </p>
          <p className="mt-3 pt-3 border-t border-[#E9EEF3] text-[14px] leading-[1.6] text-[#586779]">
            {activeLayer.coordinationNote}
          </p>
        </div>
      </div>

      {/* Right Conceptual Multi-Layer SVG Diagram */}
      <div className="lg:col-span-7 space-y-4">
        <div className="engineering-dossier-sheet rounded-[8px] p-4 sm:p-6 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E9EEF3]">
            <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.12em] text-[#10243A]">
              CONCEPTUAL STRUCTURAL LAYER DIAGRAM // {activeLayer.refCode}
            </span>
            <span className="font-mono-tech text-[11px] text-[#C96B37]">
              ILLUSTRATIVE VISUALISATION ONLY
            </span>
          </div>

          <svg
            viewBox="0 0 720 500"
            className="w-full h-auto block"
            role="img"
            aria-label={`Conceptual building structural diagram highlighting ${activeLayer.title}`}
          >
            <rect width="720" height="500" fill="#F8FAFC" rx="4" />
            {/* Drafting Grid */}
            <g stroke="#CAD8E6" strokeWidth="0.8" opacity="0.55">
              <path d="M0 60H720M0 120H720M0 180H720M0 240H720M0 300H720M0 360H720M0 420H720" />
              <path d="M80 0V500M160 0V500M240 0V500M320 0V500M400 0V500M480 0V500M560 0V500M640 0V500" />
            </g>

            {/* Layer 06: Ground Conditions */}
            <g
              className="structural-layer-transition cursor-pointer"
              opacity={isSelected('ground-conditions') ? 1 : 0.45}
              onClick={() => setActiveId('ground-conditions')}
            >
              <rect
                x="50"
                y="375"
                width="620"
                height="92"
                fill={isSelected('ground-conditions') ? '#D7C8B6' : '#E7E0D6'}
                stroke={isSelected('ground-conditions') ? '#6E5A47' : '#CAD8E6'}
                strokeWidth={isSelected('ground-conditions') ? 2.5 : 1}
              />
              <line
                x1="50"
                y1="375"
                x2="670"
                y2="375"
                stroke="#10243A"
                strokeWidth="2"
              />
              <text
                x="68"
                y="452"
                fill="#5A4837"
                fontFamily="monospace"
                fontSize="11"
              >
                L06 // SUPPORTING GROUND STRATA (CONCEPTUAL)
              </text>
            </g>

            {/* Layer 05: Foundation System */}
            <g
              className="structural-layer-transition cursor-pointer"
              opacity={isSelected('foundation-system') ? 1 : 0.48}
              onClick={() => setActiveId('foundation-system')}
            >
              {[165, 340, 515].map((cx) => (
                <g key={cx}>
                  <rect
                    x={cx - 12}
                    y="350"
                    width="24"
                    height="56"
                    fill={isSelected('foundation-system') ? '#C96B37' : '#FFFFFF'}
                    fillOpacity={isSelected('foundation-system') ? 0.25 : 1}
                    stroke={isSelected('foundation-system') ? '#C96B37' : '#10243A'}
                    strokeWidth={isSelected('foundation-system') ? 2.5 : 1.5}
                  />
                  <polygon
                    points={`${cx - 34},406 ${cx + 34},406 ${cx + 44},426 ${cx - 44},426`}
                    fill={isSelected('foundation-system') ? '#C96B37' : '#E8F0FC'}
                    fillOpacity={isSelected('foundation-system') ? 0.3 : 1}
                    stroke={isSelected('foundation-system') ? '#C96B37' : '#10243A'}
                    strokeWidth={isSelected('foundation-system') ? 2.5 : 1.5}
                  />
                </g>
              ))}
              <rect
                x="140"
                y="362"
                width="440"
                height="13"
                fill={isSelected('foundation-system') ? '#C96B37' : '#D4DEE8'}
                stroke={isSelected('foundation-system') ? '#A75224' : '#586779'}
                strokeWidth="1.5"
              />
            </g>

            {/* Layer 03: Floor Systems */}
            <g
              className="structural-layer-transition cursor-pointer"
              opacity={isSelected('floor-systems') ? 1 : 0.5}
              onClick={() => setActiveId('floor-systems')}
            >
              {[120, 200, 280, 352].map((y) => (
                <rect
                  key={y}
                  x="130"
                  y={y}
                  width="460"
                  height="14"
                  rx="2"
                  fill={isSelected('floor-systems') ? '#10243A' : '#E8F0FC'}
                  stroke={isSelected('floor-systems') ? '#2457F5' : '#10243A'}
                  strokeWidth={isSelected('floor-systems') ? 2.2 : 1.3}
                />
              ))}
            </g>

            {/* Layer 04: Vertical Elements */}
            <g
              className="structural-layer-transition cursor-pointer"
              opacity={isSelected('vertical-elements') ? 1 : 0.52}
              onClick={() => setActiveId('vertical-elements')}
            >
              {[158, 333, 508].map((x) => (
                <rect
                  key={x}
                  x={x}
                  y="120"
                  width="18"
                  height="242"
                  fill={isSelected('vertical-elements') ? '#28785D' : '#FFFFFF'}
                  stroke={isSelected('vertical-elements') ? '#1B5642' : '#10243A'}
                  strokeWidth={isSelected('vertical-elements') ? 2.4 : 1.4}
                />
              ))}
              {/* Core Shaft */}
              <rect
                x="415"
                y="120"
                width="42"
                height="242"
                fill={isSelected('vertical-elements') ? '#28785D' : '#E9EEF3'}
                fillOpacity={isSelected('vertical-elements') ? 0.35 : 0.8}
                stroke={isSelected('vertical-elements') ? '#28785D' : '#586779'}
                strokeWidth={isSelected('vertical-elements') ? 2.4 : 1.2}
                strokeDasharray={isSelected('vertical-elements') ? 'none' : '4 3'}
              />
            </g>

            {/* Layer 02: Structural Framework */}
            <g
              className="structural-layer-transition cursor-pointer"
              opacity={isSelected('structural-framework') ? 1 : 0.45}
              onClick={() => setActiveId('structural-framework')}
            >
              <g
                stroke={isSelected('structural-framework') ? '#2457F5' : '#586779'}
                strokeWidth={isSelected('structural-framework') ? 3.5 : 1.5}
              >
                <line x1="158" y1="120" x2="526" y2="120" />
                <line x1="158" y1="200" x2="526" y2="200" />
                <line x1="158" y1="280" x2="526" y2="280" />
                <line x1="167" y1="120" x2="342" y2="200" strokeDasharray="5 4" />
                <line x1="342" y1="200" x2="517" y2="280" strokeDasharray="5 4" />
              </g>
            </g>

            {/* Layer 01: Architectural Envelope */}
            <g
              className="structural-layer-transition cursor-pointer"
              opacity={isSelected('architectural-envelope') ? 1 : 0.38}
              onClick={() => setActiveId('architectural-envelope')}
            >
              <rect
                x="114"
                y="94"
                width="492"
                height="278"
                rx="3"
                fill={isSelected('architectural-envelope') ? '#42C4E5' : 'none'}
                fillOpacity={isSelected('architectural-envelope') ? 0.14 : 0}
                stroke={isSelected('architectural-envelope') ? '#0E6D87' : '#42C4E5'}
                strokeWidth={isSelected('architectural-envelope') ? 3 : 1.5}
                strokeDasharray={isSelected('architectural-envelope') ? 'none' : '7 5'}
              />
              {/* Roof Parapet */}
              <line
                x1="114"
                y1="94"
                x2="606"
                y2="94"
                stroke={isSelected('architectural-envelope') ? '#0E6D87' : '#42C4E5'}
                strokeWidth="2.5"
              />
            </g>

            {/* Annotation Callout */}
            <g>
              <line
                x1="560"
                y1="62"
                x2="520"
                y2="108"
                stroke="#2457F5"
                strokeWidth="1.5"
              />
              <circle cx="520" cy="108" r="4" fill="#2457F5" />
              <rect
                x="456"
                y="26"
                width="234"
                height="38"
                rx="4"
                fill="#FFFFFF"
                stroke="#D4DEE8"
              />
              <text
                x="470"
                y="49"
                fill="#10243A"
                fontFamily="monospace"
                fontSize="11.5"
                fontWeight="600"
              >
                ACTIVE: {activeLayer.refCode}
              </text>
            </g>
          </svg>
        </div>

        <DemoNotice text={STRUCTURAL_LAB_NOTICE} compact />
      </div>
    </div>
  );
}

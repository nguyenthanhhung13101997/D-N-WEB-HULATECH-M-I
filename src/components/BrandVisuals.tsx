import React, { useState } from 'react';
import type { ProductVisualVariant } from '../types/store';

export const ASSET_IMAGES = {
  heroRack: '/src/assets/images/hero_rack_banner_1797474757130.jpg',
  heroNet: '/src/assets/images/hero_network_devices_1797474756581.jpg',
  cat6Cable: '/src/assets/images/product_cat6_cable_1797474756003.jpg',
  serverRack: '/src/assets/images/product_server_rack_1797474760906.jpg',
  fiberKit: '/src/assets/images/product_fiber_equipment_1797474758050.jpg',
  enterpriseSwitch: '/src/assets/images/product_enterprise_switch_1797474759147.jpg',
} as const;

export const LOGO_ASSET_URL = '/assets/aistudio/logo___i_di_n_website_8215edb1.png';

export const HulatechLogo: React.FC<{ compact?: boolean; inverted?: boolean }> = ({
  compact = false,
  inverted = false,
}) => {
  const subText = inverted ? 'text-zinc-300' : 'text-zinc-500';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      {inverted ? (
        <span className="inline-flex items-center justify-center bg-white px-2.5 py-1.5 rounded-xl shadow-xs shrink-0">
          <img
            src={LOGO_ASSET_URL}
            alt="Logo Hulatech Thịnh Phát"
            className={`${compact ? 'h-7' : 'h-8'} w-auto object-contain`}
          />
        </span>
      ) : (
        <img
          src={LOGO_ASSET_URL}
          alt="Logo Hulatech Thịnh Phát"
          className={`${compact ? 'h-8 sm:h-9' : 'h-11'} w-auto object-contain shrink-0`}
        />
      )}
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${
            compact ? 'text-[16px] sm:text-[18px]' : 'text-xl'
          } ${inverted ? 'text-white' : 'text-[#0B0C0E]'}`}
        >
          HULA<span className={inverted ? 'text-[#FF3B3B]' : 'text-[#DC0A0A]'}>TECH</span>
        </span>
        {!compact && (
          <span className={`text-[10px] font-bold tracking-[0.14em] mt-1 ${subText}`}>
            THỊNH PHÁT TELECOM
          </span>
        )}
      </span>
    </span>
  );
};

const PHOTO_MAP: Partial<Record<ProductVisualVariant, string>> = {
  'photo-cat6': ASSET_IMAGES.cat6Cable,
  'photo-rack': ASSET_IMAGES.serverRack,
  'photo-fiber': ASSET_IMAGES.fiberKit,
  'photo-switch': ASSET_IMAGES.enterpriseSwitch,
  'photo-hero-rack': ASSET_IMAGES.heroRack,
  'photo-hero-net': ASSET_IMAGES.heroNet,
};

function renderTechnicalSvg(variant: ProductVisualVariant): React.ReactNode {
  switch (variant) {
    case 'svg-control-cable':
      return (
        <svg viewBox="0 0 260 195" className="w-full h-full" aria-hidden="true">
          <rect width="260" height="195" fill="transparent" rx="8" />
          <ellipse cx="115" cy="108" rx="64" ry="56" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          <ellipse cx="115" cy="108" rx="46" ry="40" fill="#475569" stroke="#334155" strokeWidth="10" />
          <ellipse cx="115" cy="108" rx="22" ry="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
          <path d="M168 124 C205 124 215 110 232 98" stroke="#64748B" strokeWidth="14" strokeLinecap="round" fill="none" />
          <path d="M230 99 L246 88" stroke="#DC0A0A" strokeWidth="4" strokeLinecap="round" />
          <path d="M232 103 L248 97" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <path d="M224 101 L236 94" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
          <text x="16" y="28" fill="#64748B" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            RS485 SHIELDED 18AWG
          </text>
        </svg>
      );
    case 'svg-coax-cable':
      return (
        <svg viewBox="0 0 260 195" className="w-full h-full" aria-hidden="true">
          <rect width="260" height="195" fill="transparent" rx="8" />
          <path d="M25 130 L155 82" stroke="#1E293B" strokeWidth="30" strokeLinecap="round" />
          <path d="M150 84 L184 71" stroke="#94A3B8" strokeWidth="22" strokeLinecap="round" strokeDasharray="4 3" />
          <path d="M180 73 L210 62" stroke="#E2E8F0" strokeWidth="14" strokeLinecap="round" />
          <path d="M208 62 L236 52" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
          <text x="16" y="28" fill="#64748B" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            RG6 COAXIAL 75Ω
          </text>
        </svg>
      );
    case 'svg-fiber-cable':
      return (
        <svg viewBox="0 0 260 195" className="w-full h-full" aria-hidden="true">
          <rect width="260" height="195" fill="transparent" rx="8" />
          <circle cx="96" cy="105" r="54" fill="#1E293B" />
          <circle cx="96" cy="105" r="42" fill="#334155" stroke="#0F172A" strokeWidth="5" />
          <circle cx="96" cy="105" r="14" fill="#F8FAFC" />
          <path d="M148 112 C180 112 195 100 218 88" stroke="#0F172A" strokeWidth="15" strokeLinecap="round" fill="none" />
          <path d="M218 88 L242 74" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M220 92 L245 84" stroke="#EAB308" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M220 96 L244 95" stroke="#DC0A0A" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M218 100 L242 106" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <text x="16" y="28" fill="#64748B" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            SINGLEMODE 12FO G.652D
          </text>
        </svg>
      );
    case 'svg-patch-cord':
      return (
        <svg viewBox="0 0 260 195" className="w-full h-full" aria-hidden="true">
          <rect width="260" height="195" fill="transparent" rx="8" />
          <circle cx="130" cy="96" r="48" fill="none" stroke="#EAB308" strokeWidth="10" />
          <circle cx="130" cy="96" r="38" fill="none" stroke="#FACC15" strokeWidth="6" />
          <rect x="46" y="132" width="26" height="14" rx="2" fill="#2563EB" />
          <rect x="34" y="135" width="12" height="8" rx="1" fill="#E2E8F0" stroke="#94A3B8" />
          <rect x="188" y="132" width="26" height="14" rx="2" fill="#2563EB" />
          <rect x="214" y="135" width="12" height="8" rx="1" fill="#E2E8F0" stroke="#94A3B8" />
          <path d="M72 139 L100 136" stroke="#EAB308" strokeWidth="5" />
          <path d="M188 139 L160 136" stroke="#EAB308" strokeWidth="5" />
          <text x="16" y="28" fill="#64748B" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            DUPLEX PATCH CORD
          </text>
        </svg>
      );
    case 'svg-wifi-ap':
      return (
        <svg viewBox="0 0 260 195" className="w-full h-full" aria-hidden="true">
          <rect width="260" height="195" fill="transparent" rx="8" />
          <ellipse cx="130" cy="112" rx="74" ry="38" fill="#CBD5E1" opacity="0.45" />
          <ellipse cx="130" cy="100" rx="74" ry="38" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2.5" />
          <ellipse cx="130" cy="96" rx="46" ry="22" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
          <ellipse cx="130" cy="96" rx="16" ry="7" fill="none" stroke="#DC0A0A" strokeWidth="2.5" />
          <text x="16" y="28" fill="#64748B" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            WI-FI 7 ENTERPRISE AP
          </text>
        </svg>
      );
    case 'svg-nas-server':
      return (
        <svg viewBox="0 0 260 195" className="w-full h-full" aria-hidden="true">
          <rect width="260" height="195" fill="transparent" rx="8" />
          <rect x="26" y="64" width="208" height="72" rx="5" fill="#18181B" />
          <rect x="36" y="74" width="42" height="24" rx="2" fill="#27272A" stroke="#52525B" />
          <rect x="82" y="74" width="42" height="24" rx="2" fill="#27272A" stroke="#52525B" />
          <rect x="128" y="74" width="42" height="24" rx="2" fill="#27272A" stroke="#52525B" />
          <rect x="174" y="74" width="42" height="24" rx="2" fill="#27272A" stroke="#52525B" />
          <rect x="36" y="102" width="42" height="24" rx="2" fill="#27272A" stroke="#52525B" />
          <rect x="82" y="102" width="42" height="24" rx="2" fill="#27272A" stroke="#52525B" />
          <rect x="128" y="102" width="42" height="24" rx="2" fill="#27272A" stroke="#52525B" />
          <rect x="174" y="102" width="42" height="24" rx="2" fill="#27272A" stroke="#52525B" />
          <circle cx="225" cy="82" r="3" fill="#22C55E" />
          <circle cx="225" cy="94" r="3" fill="#DC0A0A" />
          <text x="16" y="28" fill="#64748B" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            2U 8-BAY RACK NAS
          </text>
        </svg>
      );
    case 'svg-hdpe-pipe':
      return (
        <svg viewBox="0 0 260 195" className="w-full h-full" aria-hidden="true">
          <rect width="260" height="195" fill="transparent" rx="8" />
          <circle cx="130" cy="102" r="56" fill="none" stroke="#EA580C" strokeWidth="18" strokeDasharray="8 4" />
          <circle cx="130" cy="102" r="36" fill="none" stroke="#F97316" strokeWidth="12" strokeDasharray="6 3" />
          <circle cx="130" cy="102" r="22" fill="#F8FAFC" />
          <text x="16" y="28" fill="#64748B" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            HDPE CONDUIT 65/85
          </text>
        </svg>
      );
    case 'svg-ups':
      return (
        <svg viewBox="0 0 260 195" className="w-full h-full" aria-hidden="true">
          <rect width="260" height="195" fill="transparent" rx="8" />
          <rect x="28" y="66" width="204" height="68" rx="6" fill="#0F172A" />
          <rect x="44" y="82" width="52" height="34" rx="3" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
          <text x="52" y="103" fill="#38BDF8" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            230V
          </text>
          <rect x="110" y="82" width="106" height="34" rx="2" fill="#1E293B" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={i} x1={120 + i * 14} y1="86" x2={120 + i * 14} y2="112" stroke="#475569" strokeWidth="4" />
          ))}
          <rect x="28" y="66" width="204" height="5" fill="#DC0A0A" />
          <text x="16" y="28" fill="#64748B" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            SMART-UPS 1500VA 2U
          </text>
        </svg>
      );
    case 'svg-camera':
      return (
        <svg viewBox="0 0 260 195" className="w-full h-full" aria-hidden="true">
          <rect width="260" height="195" fill="transparent" rx="8" />
          <ellipse cx="130" cy="78" rx="62" ry="20" fill="#E2E8F0" />
          <path d="M68 78 A62 58 0 0 0 192 78 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="130" cy="106" r="24" fill="#18181B" />
          <circle cx="130" cy="106" r="12" fill="#0F172A" stroke="#64748B" strokeWidth="2" />
          <circle cx="126" cy="102" r="4" fill="#38BDF8" opacity="0.7" />
          <rect x="114" y="64" width="32" height="5" rx="2" fill="#DC0A0A" />
          <text x="16" y="28" fill="#64748B" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            4MP IP DOME ACUSENSE
          </text>
        </svg>
      );
    case 'svg-sfp-module':
      return (
        <svg viewBox="0 0 260 195" className="w-full h-full" aria-hidden="true">
          <rect width="260" height="195" fill="transparent" rx="8" />
          <rect x="52" y="74" width="144" height="44" rx="4" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          <rect x="74" y="82" width="76" height="28" rx="2" fill="#FFFFFF" />
          <text x="82" y="100" fill="#0F172A" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            10G-LR 20KM
          </text>
          <rect x="196" y="80" width="22" height="32" rx="2" fill="#2563EB" />
          <rect x="38" y="84" width="14" height="24" fill="#D97706" />
          <text x="16" y="28" fill="#64748B" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            SFP+ 10GBPS MODULE
          </text>
        </svg>
      );
    case 'svg-odf-outdoor':
    case 'svg-converter':
    default:
      return (
        <svg viewBox="0 0 260 195" className="w-full h-full" aria-hidden="true">
          <rect width="260" height="195" fill="transparent" rx="8" />
          <rect x="48" y="62" width="164" height="74" rx="6" fill="#1E293B" />
          <rect x="64" y="82" width="32" height="28" rx="2" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
          <rect x="112" y="82" width="32" height="28" rx="2" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="172" cy="88" r="4" fill="#22C55E" />
          <circle cx="188" cy="88" r="4" fill="#22C55E" />
          <circle cx="172" cy="104" r="4" fill="#DC0A0A" />
          <rect x="48" y="62" width="164" height="5" fill="#DC0A0A" />
          <text x="16" y="28" fill="#64748B" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            INDUSTRIAL CONVERTER
          </text>
        </svg>
      );
  }
}

export const ProductVisual: React.FC<{
  variant: ProductVisualVariant;
  alt: string;
  className?: string;
}> = ({ variant, alt, className = 'w-full h-full object-contain' }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const photoUrl = PHOTO_MAP[variant];

  if (photoUrl && !imgFailed) {
    return (
      <img
        src={photoUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${className} mix-blend-multiply`}
      />
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center">
      {renderTechnicalSvg(variant)}
    </div>
  );
};

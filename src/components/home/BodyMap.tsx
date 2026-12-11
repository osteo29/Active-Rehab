import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import type {Language} from '../../services/translations';
import {navigationPaths} from '../../utils/langUrlHelper';
import {regionLabel, type BodyRegionKey} from './bodyRegions';

type Joint = {key: BodyRegionKey; cx: number; cy: number; anchor: 'start' | 'end'};

/**
 * Interactive body map. Joints are the entry points into the protocol library,
 * so the home page can start from the body instead of a list of links.
 */
const JOINTS: Joint[] = [
  {key: 'Neck', cx: 160, cy: 96, anchor: 'end'},
  {key: 'Shoulder', cx: 100, cy: 120, anchor: 'end'},
  {key: 'Shoulder', cx: 220, cy: 120, anchor: 'start'},
  {key: 'Elbow', cx: 72, cy: 198, anchor: 'end'},
  {key: 'Elbow', cx: 248, cy: 198, anchor: 'start'},
  {key: 'Wrist', cx: 58, cy: 272, anchor: 'end'},
  {key: 'Wrist', cx: 262, cy: 272, anchor: 'start'},
  {key: 'Back', cx: 160, cy: 212, anchor: 'start'},
  {key: 'Hip', cx: 124, cy: 252, anchor: 'end'},
  {key: 'Hip', cx: 196, cy: 252, anchor: 'start'},
  {key: 'Knee', cx: 114, cy: 362, anchor: 'end'},
  {key: 'Knee', cx: 206, cy: 362, anchor: 'start'},
  {key: 'Ankle', cx: 106, cy: 470, anchor: 'end'},
  {key: 'Ankle', cx: 214, cy: 470, anchor: 'start'},
];

export default function BodyMap({
  lang,
  onSelect,
  selected,
}: {
  lang: Language;
  /** When given, a tap opens the protocol in place instead of leaving the page. */
  onSelect?: (key: BodyRegionKey) => void;
  selected?: BodyRegionKey | null;
}) {
  const isAr = lang === 'ar';
  const navigate = useNavigate();
  const [active, setActive] = useState<BodyRegionKey | null>(null);

  const go = (key: BodyRegionKey) => (event: React.MouseEvent) => {
    event.preventDefault();
    if (onSelect) {
      onSelect(key);
      return;
    }
    navigate(`${navigationPaths.injuries(lang)}?region=${encodeURIComponent(key)}`);
  };

  return (
    <div className="body-map relative">
      <svg
        viewBox="0 0 320 520"
        role="img"
        aria-label={isAr ? 'خريطة الجسم: اختار منطقة' : 'Body map: choose a region'}
        className="h-[330px] w-auto sm:h-auto sm:w-full sm:max-w-[360px]"
      >
        <defs>
          <linearGradient id="body-stroke" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f7f3ea" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#f7f3ea" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="body-scan" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e3b65f" stopOpacity="0" />
            <stop offset="45%" stopColor="#e3b65f" stopOpacity="0.35" />
            <stop offset="55%" stopColor="#e3b65f" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#e3b65f" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Figure: a wireframe body, deliberately geometric rather than clinical. */}
        <g fill="none" stroke="url(#body-stroke)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="160" cy="58" r="27" />
          <path d="M160 85 L160 106" />
          <path d="M100 120 L220 120" />
          <path d="M160 106 L160 250" />
          <path d="M124 250 L196 250" />
          <path d="M100 120 C92 150 82 176 72 198" />
          <path d="M72 198 C66 224 60 250 58 272" />
          <path d="M220 120 C228 150 238 176 248 198" />
          <path d="M248 198 C254 224 260 250 262 272" />
          <path d="M58 272 L52 300" />
          <path d="M262 272 L268 300" />
          <path d="M124 250 C120 290 116 326 114 362" />
          <path d="M196 250 C200 290 204 326 206 362" />
          <path d="M114 362 C110 400 108 436 106 470" />
          <path d="M206 362 C210 400 212 436 214 470" />
          <path d="M106 470 L92 482" />
          <path d="M214 470 L228 482" />
          <path d="M138 168 C148 176 172 176 182 168" />
          <path d="M136 196 C148 204 172 204 184 196" />
        </g>

        {/* Scan sweep */}
        <rect className="body-map-scan" x="30" y="0" width="260" height="160" fill="url(#body-scan)" opacity="0" />

        {/* Joints */}
        {JOINTS.map((joint) => {
          const isActive = active === joint.key;
          const isSelected = selected === joint.key;
          const label = regionLabel(joint.key, isAr);
          return (
            <a
              key={`${joint.key}-${joint.cx}`}
              href={`${navigationPaths.injuries(lang)}?region=${encodeURIComponent(joint.key)}`}
              onClick={go(joint.key)}
              onMouseEnter={() => setActive(joint.key)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(joint.key)}
              onBlur={() => setActive(null)}
              aria-label={isAr ? `بروتوكولات ${label}` : `${label} protocols`}
              aria-pressed={onSelect ? isSelected : undefined}
              className={`body-map-joint cursor-pointer ${isSelected ? 'is-selected' : ''}`}
            >
              <circle cx={joint.cx} cy={joint.cy} r="18" fill="transparent" />
              {isActive || isSelected ? (
                <circle cx={joint.cx} cy={joint.cy} r="11" fill="none" stroke="#e3b65f" strokeWidth="1.2" opacity="0.75" />
              ) : null}
              <circle cx={joint.cx} cy={joint.cy} r={isActive || isSelected ? 7 : 5} fill="#e3b65f" />
              <circle
                cx={joint.cx}
                cy={joint.cy}
                r="6"
                fill="none"
                stroke="#e3b65f"
                strokeWidth="1"
                className={isActive ? undefined : 'body-map-pulse'}
              />
              <text
                x={joint.anchor === 'end' ? joint.cx - 18 : joint.cx + 18}
                y={joint.cy + 4}
                textAnchor={joint.anchor}
                className={`body-map-label ${isActive || isSelected ? 'is-active' : ''}`}
              >
                {label}
              </text>
            </a>
          );
        })}
      </svg>

      <p className="mt-2 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--hero-soft)]">
        {isAr ? 'اضغط على أي مفصل' : 'Tap a joint'}
      </p>
    </div>
  );
}

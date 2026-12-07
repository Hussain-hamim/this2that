import type { ToolMeta } from '@/tools/registry'
import { cn } from './ui'

export type BuddyPose =
  | 'idle' | 'merge' | 'split' | 'compress' | 'sign' | 'lock' | 'convert'
  | 'image' | 'video' | 'audio' | 'code' | 'search' | 'magic' | 'edit'
  | 'archive' | 'ai' | 'scan' | 'print'

/** Map a tool to a Folder Buddy pose from slug / name / category. */
export function buddyPose(tool: Pick<ToolMeta, 'slug' | 'name' | 'category' | 'tags'> | { slug: string; name?: string; category?: string; tags?: string[] }): BuddyPose {
  const hay = `${tool.slug} ${tool.name ?? ''} ${(tool.tags ?? []).join(' ')} ${tool.category ?? ''}`.toLowerCase()
  if (/\b(merge|combine|join|concat)\b/.test(hay)) return 'merge'
  if (/\b(split|extract|page|crop|trim|cut)\b/.test(hay)) return 'split'
  if (/\b(compress|shrink|optimize|minify|reduce)\b/.test(hay)) return 'compress'
  if (/\b(sign|signature|quill)\b/.test(hay)) return 'sign'
  if (/\b(redact|encrypt|decrypt|password|lock|secure|hash|vault|privacy)\b/.test(hay)) return 'lock'
  if (/\b(ocr|scan|detect)\b/.test(hay)) return 'scan'
  if (/\b(print|pdf.?print)\b/.test(hay)) return 'print'
  if (/\b(ai|llm|gpt|neural|whisper|segment|remove.?background)\b/.test(hay) || tool.category === 'ai') return 'ai'
  if (/\b(zip|unzip|archive|tar|rar|7z)\b/.test(hay) || tool.category === 'archive') return 'archive'
  if (/\b(image|photo|png|jpg|webp|svg|heic|gif|resize|rotate|watermark)\b/.test(hay) || tool.category === 'image') return 'image'
  if (/\b(video|mp4|webm|gif.?maker|ffmpeg|clip)\b/.test(hay) || tool.category === 'video') return 'video'
  if (/\b(audio|mp3|wav|sound|speech|tts|voice)\b/.test(hay) || tool.category === 'audio') return 'audio'
  if (/\b(json|yaml|xml|code|regex|sql|markdown|html|css|js)\b/.test(hay) || tool.category === 'dev') return 'code'
  if (/\b(search|find|lookup)\b/.test(hay)) return 'search'
  if (/\b(create|blank|new|generate|magic|qr)\b/.test(hay)) return 'magic'
  if (/\b(edit|annotate|draw|paint|whiteboard|sketch)\b/.test(hay)) return 'edit'
  if (/\b(convert|to-|from-|transcode|translate)\b/.test(hay) || tool.category === 'convert') return 'convert'
  return 'idle'
}

/** @deprecated use buddyPose */
export const foxPose = buddyPose
export type FoxPose = BuddyPose

/* Soft paper palette — reads like PDF24 cream sheep, but as a folder */
const paper = '#FFE8C2'
const paperDeep = '#F0C98A'
const paperShade = '#E8B86E'
const ink = '#1A3A5C'
const blush = '#FF9E8A'
const white = '#FFFFFF'
const accentSoft = 'color-mix(in oklab, currentColor 22%, transparent)'

type Arms = 'down' | 'out' | 'up' | 'hold' | 'cheer'
type Mouth = 'smile' | 'grin' | 'o' | 'flat' | 'smirk'

function Eye({ cx, cy, look = 0, size = 1 }: { cx: number; cy: number; look?: number; size?: number }) {
  const r = 3.6 * size
  const pr = 1.55 * size
  return (
    <g className="buddy-eye" style={{ transformOrigin: `${cx}px ${cy}px` }}>
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 1.05} fill={white} stroke={ink} strokeWidth="1.6" />
      <circle cx={cx + look * 0.9} cy={cy + 0.35} r={pr} fill={ink} />
      <circle cx={cx + look * 0.9 - 0.55} cy={cy - 0.55} r={0.7 * size} fill={white} />
    </g>
  )
}

function Hand({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <ellipse cx="0" cy="0" rx="3.2" ry="2.6" fill={paperDeep} stroke={ink} strokeWidth="1.5" />
      <path d="M-1.2 -1.8 Q-0.2 -3.4 1.2 -1.6" fill="none" stroke={ink} strokeWidth="1.2" strokeLinecap="round" />
    </g>
  )
}

function Foot({ x, y }: { x: number; y: number }) {
  return <ellipse cx={x} cy={y} rx="4.2" ry="2.1" fill={paperShade} stroke={ink} strokeWidth="1.45" />
}

/** Plump folder character — cream body, bold outline, shiny eyes. */
function Buddy({
  cx = 32, cy = 34, scale = 1, look = 0, mouth = 'smile', arms = 'down', bounce = 0,
}: {
  cx?: number; cy?: number; scale?: number; look?: number
  mouth?: Mouth; arms?: Arms; bounce?: number
}) {
  const y = cy + bounce
  return (
    <g transform={`translate(${cx} ${y}) scale(${scale})`}>
      {/* soft ground shadow — breathes with bob */}
      <ellipse className="buddy-shadow" cx="0" cy="22" rx="16" ry="3.2" fill={ink} opacity=".12" />

      <g className="buddy-body">
        {/* feet */}
        <Foot x={-7} y={20.5} />
        <Foot x={7} y={20.5} />

        {/* body — rounded folder */}
        <path
          d="M-16 -6 C-16 -10 -13 -12 -9 -12 H-2 L2 -7 H14 C18 -7 20 -5 20 -1 V14 C20 18 17 21 13 21 H-13 C-17 21 -20 18 -20 14 V-2 C-20 -5 -18 -6 -16 -6 Z"
          fill={paper}
          stroke={ink}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* tab highlight */}
        <path d="M-9 -12 H-2 L2 -7 H-5.5 Z" fill={paperDeep} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
        {/* pocket crease */}
        <path d="M-18 1 H18" fill="none" stroke={ink} strokeWidth="1.4" opacity=".28" strokeLinecap="round" />
        {/* soft belly shade */}
        <ellipse cx="0" cy="10" rx="11" ry="6" fill={paperShade} opacity=".35" />

        {/* cheeks */}
        <ellipse className="buddy-cheek" cx={-8.5} cy="6.5" rx="2.4" ry="1.5" fill={blush} opacity=".55" />
        <ellipse className="buddy-cheek" cx={8.5} cy="6.5" rx="2.4" ry="1.5" fill={blush} opacity=".55" />

        {/* face */}
        <Eye cx={-5.5} cy="3.5" look={look} />
        <Eye cx={5.5} cy="3.5" look={look} />

        {mouth === 'smile' && <path d="M-3.5 9.5 Q0 12.5 3.5 9.5" fill="none" stroke={ink} strokeWidth="1.7" strokeLinecap="round" />}
        {mouth === 'grin' && (
          <>
            <path d="M-4.5 9 Q0 13.5 4.5 9" fill={white} stroke={ink} strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M-2.2 10.2 H2.2" stroke={ink} strokeWidth="1.1" opacity=".35" />
          </>
        )}
        {mouth === 'o' && <ellipse cx="0" cy="10" rx="2.2" ry="2.6" fill={white} stroke={ink} strokeWidth="1.5" />}
        {mouth === 'flat' && <path d="M-3 10 H3" fill="none" stroke={ink} strokeWidth="1.7" strokeLinecap="round" />}
        {mouth === 'smirk' && <path d="M-2 9.5 Q2 11.5 4.5 8.5" fill="none" stroke={ink} strokeWidth="1.7" strokeLinecap="round" />}

        {/* arms + hands */}
        {arms === 'down' && (
          <g className="buddy-arms">
            <path d="M-19 4 Q-24 10 -20 16" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
            <path d="M19 4 Q24 10 20 16" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
            <Hand x={-20} y={17} rot={-20} />
            <Hand x={20} y={17} rot={20} />
          </g>
        )}
        {arms === 'out' && (
          <g className="buddy-arms">
            <path d="M-19 3 Q-27 2 -28 8" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
            <path d="M19 3 Q27 2 28 8" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
            <Hand x={-28.5} y={9} rot={-10} />
            <Hand x={28.5} y={9} rot={10} />
          </g>
        )}
        {arms === 'up' && (
          <g className="buddy-arms buddy-arms-up">
            <path d="M-18 2 Q-24 -6 -18 -10" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
            <path d="M18 2 Q24 -6 18 -10" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
            <Hand x={-17} y={-11} rot={-30} />
            <Hand x={17} y={-11} rot={30} />
          </g>
        )}
        {arms === 'hold' && (
          <g className="buddy-arms">
            <path d="M-19 4 Q-22 10 -12 14" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
            <path d="M19 4 Q22 10 12 14" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
            <Hand x={-11} y={14.5} rot={15} />
            <Hand x={11} y={14.5} rot={-15} />
          </g>
        )}
        {arms === 'cheer' && (
          <g className="buddy-arms buddy-arms-up">
            <path d="M-18 1 Q-22 -8 -14 -14" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
            <path d="M18 1 Q22 -8 14 -14" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
            <Hand x={-13} y={-15} rot={-40} />
            <Hand x={13} y={-15} rot={40} />
          </g>
        )}
      </g>
    </g>
  )
}

function Sheet({ x, y, w = 12, h = 15, rot = 0, lines = true }: { x: number; y: number; w?: number; h?: number; rot?: number; lines?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <g className="buddy-prop">
        <rect x={-w / 2} y={0} width={w} height={h} rx="2" fill={white} stroke={ink} strokeWidth="1.6" />
        <path d={`M${-w / 2 + 1.5} 0 L${-w / 2 + 4} -3 H${w / 2 - 1} V0`} fill={paper} stroke={ink} strokeWidth="1.4" strokeLinejoin="round" opacity=".9" />
        {lines && (
          <>
            <path d={`M${-w / 2 + 2.2} ${4} H${w / 2 - 2.2}`} stroke={ink} strokeWidth="1.1" opacity=".28" strokeLinecap="round" />
            <path d={`M${-w / 2 + 2.2} ${7} H${w / 2 - 2.2}`} stroke={ink} strokeWidth="1.1" opacity=".22" strokeLinecap="round" />
            <path d={`M${-w / 2 + 2.2} ${10} H${w / 2 - 3.2}`} stroke={ink} strokeWidth="1.1" opacity=".16" strokeLinecap="round" />
          </>
        )}
      </g>
    </g>
  )
}

function PoseArt({ pose }: { pose: BuddyPose }) {
  switch (pose) {
    case 'merge':
      return (
        <g>
          <Sheet x={10} y={10} rot={-12} />
          <Sheet x={54} y={10} rot={12} />
          <Buddy cx={32} cy={36} arms="hold" mouth="grin" look={0} />
          <path d="M18 26 H26 M38 26 H46" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M26 22 L31 26 L26 30 M38 22 L33 26 L38 30" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )
    case 'split':
      return (
        <g>
          <Buddy cx={20} cy={36} look={2} arms="hold" mouth="smirk" />
          <Sheet x={46} y={8} h={20} />
          <g transform="translate(48 22) rotate(28)">
            <g className="buddy-prop" stroke={ink} strokeWidth="1.7" fill="none" strokeLinecap="round">
              <circle cx="0" cy="-4" r="2.6" fill={paper} />
              <circle cx="0" cy="4" r="2.6" fill={paper} />
              <path d="M0 -1.4 V1.4" />
              <path d="M1.8 -5.2 L9 -11 M1.8 5.2 L9 11" />
            </g>
          </g>
          <path d="M44 16 V28" stroke={ink} strokeWidth="1.4" strokeDasharray="2.2 2" opacity=".55" />
        </g>
      )
    case 'compress':
      return (
        <g>
          <path d="M16 6 H48 M16 13 H48" stroke={ink} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M32 6 V13" stroke={ink} strokeWidth="2.1" />
          <rect x="22" y="14" width="20" height="7" rx="1.6" fill={paperDeep} stroke={ink} strokeWidth="1.6" />
          <path d="M32 28 V21 M27.5 25 L32 21 L36.5 25" fill="none" stroke={ink} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <Buddy cx={32} cy={42} arms="up" mouth="o" scale={0.92} />
        </g>
      )
    case 'sign':
      return (
        <g>
          <Sheet x={48} y={8} w={14} h={20} rot={6} />
          <Buddy cx={22} cy={36} look={2.2} arms="hold" mouth="smile" />
          <g stroke={ink} strokeLinecap="round">
            <path d="M34 38 L52 12" strokeWidth="2" />
            <path d="M50 10 L54.5 14.5 L46 17 Z" fill={ink} stroke="none" />
            <path d="M40 28 Q44 31 48 27" fill="none" strokeWidth="1.3" opacity=".45" />
          </g>
        </g>
      )
    case 'lock':
      return (
        <g>
          <Buddy cx={20} cy={36} look={2} arms="out" mouth="smirk" />
          <g transform="translate(42 16)">
            <g className="buddy-prop" stroke={ink} strokeWidth="1.8" strokeLinejoin="round">
              <rect x="0" y="9" width="18" height="16" rx="2.6" fill={paperDeep} />
              <path d="M3.8 9 V5.2 A5.2 5.2 0 0 1 14.2 5.2 V9" fill="none" />
              <circle cx="9" cy="16.5" r="1.8" fill={ink} stroke="none" />
              <path d="M9 18.3 V21.5" strokeWidth="1.7" strokeLinecap="round" />
            </g>
          </g>
        </g>
      )
    case 'convert':
      return (
        <g>
          <Sheet x={8} y={14} w={11} h={14} rot={-8} />
          <Sheet x={56} y={14} w={11} h={14} rot={8} />
          <Buddy cx={32} cy={38} arms="out" mouth="grin" />
          <path d="M17 28 H25 M39 28 H47" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M25 24 L29 28 L25 32 M39 24 L35 28 L39 32" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )
    case 'image':
      return (
        <g>
          <Buddy cx={18} cy={36} look={2.2} arms="hold" mouth="smile" />
          <g transform="translate(36 12)">
            <g className="buddy-prop" stroke={ink} strokeWidth="1.7" strokeLinejoin="round">
              <rect x="0" y="0" width="24" height="18" rx="2.4" fill={white} />
              <circle cx="7" cy="6" r="2.2" fill={paper} />
              <path d="M2 15 L8 9.5 L12.5 13.5 L17 8 L22 15" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        </g>
      )
    case 'video':
      return (
        <g>
          <Buddy cx={18} cy={36} look={2.2} arms="hold" mouth="grin" />
          <g transform="translate(36 14)">
            <g className="buddy-prop" stroke={ink} strokeWidth="1.7" strokeLinejoin="round">
              <rect x="0" y="0" width="24" height="17" rx="2.6" fill={paper} />
              <path d="M9 4.2 L17 8.5 L9 12.8 Z" fill={ink} stroke="none" />
            </g>
          </g>
        </g>
      )
    case 'audio':
      return (
        <g>
          <Buddy cx={22} cy={36} look={2} arms="hold" mouth="smile" />
          <g transform="translate(42 12)">
            <g className="buddy-prop" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round">
              <path d="M7 3 V22" />
              <path d="M7 3 Q20 7 7 12" />
              <path d="M7 12 Q20 16 7 21" />
              <circle cx="7" cy="3" r="2.6" fill={paperDeep} />
              <circle cx="7" cy="22" r="3.2" fill={paperDeep} />
            </g>
          </g>
        </g>
      )
    case 'code':
      return (
        <g>
          <Buddy cx={20} cy={36} look={2} arms="out" mouth="smirk" />
          <g className="buddy-prop" stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M38 16 L32 28 L38 40" />
            <path d="M52 16 L58 28 L52 40" />
            <path d="M48 14 L42 42" opacity=".7" />
          </g>
        </g>
      )
    case 'search':
      return (
        <g>
          <Buddy cx={20} cy={36} look={2.2} arms="hold" mouth="o" />
          <g transform="translate(38 12)">
            <g className="buddy-prop" stroke={ink} strokeWidth="2" fill={white}>
              <circle cx="9" cy="9" r="8.5" />
              <path d="M15.5 15.5 L23 23" fill="none" strokeLinecap="round" />
            </g>
          </g>
        </g>
      )
    case 'magic':
      return (
        <g>
          <Buddy cx={32} cy={38} arms="cheer" mouth="grin" />
          <g transform="translate(32 12)"><g className="buddy-sparkle"><path d="M0 -8 L1.8 -1.8 L8 0 L1.8 1.8 L0 8 L-1.8 1.8 L-8 0 L-1.8 -1.8 Z" fill={paper} stroke={ink} strokeWidth="1.5" strokeLinejoin="round" /></g></g>
          <g transform="translate(48 12.6)"><g className="buddy-sparkle"><path d="M0 -4.6 L1.2 -1.2 L4.8 0 L1.2 1.2 L0 4.6 L-1.2 1.2 L-4.8 0 L-1.2 -1.2 Z" fill={paperDeep} stroke={ink} strokeWidth="1.3" strokeLinejoin="round" /></g></g>
          <g transform="translate(16 14)"><g className="buddy-sparkle"><path d="M0 -4 L0.9 -1 L4 0 L0.9 1 L0 4 L-0.9 1 L-4 0 L-0.9 -1 Z" fill={paperDeep} stroke={ink} strokeWidth="1.2" strokeLinejoin="round" /></g></g>
        </g>
      )
    case 'edit':
      return (
        <g>
          <Sheet x={48} y={8} w={14} h={20} rot={5} />
          <Buddy cx={20} cy={36} look={2.2} arms="hold" mouth="smile" />
          <path d="M32 36 L48 14 L53 19 L37 41 L30 42 Z" fill={paperDeep} stroke={ink} strokeWidth="1.6" strokeLinejoin="round" />
        </g>
      )
    case 'archive':
      return (
        <g>
          <Buddy cx={18} cy={36} look={2} arms="hold" mouth="smile" />
          <g transform="translate(36 12)">
            <g className="buddy-prop" stroke={ink} strokeWidth="1.7" strokeLinejoin="round">
              <rect x="0" y="0" width="22" height="24" rx="2.4" fill={paper} />
              <path d="M0 8 H22" />
              <path d="M11 8 V24" />
              <rect x="7.5" y="4.5" width="7" height="7" rx="1.2" fill={paperDeep} />
            </g>
          </g>
        </g>
      )
    case 'ai':
      return (
        <g>
          <Buddy cx={20} cy={36} look={2} arms="out" mouth="grin" />
          <g transform="translate(40 10)">
            <g className="buddy-prop" stroke={ink} strokeWidth="1.7">
              <circle cx="11" cy="13" r="11" fill={paper} />
              <circle cx="11" cy="13" r="5.5" fill={white} />
              <path d="M11 9.2 V16.8 M7.4 13 H14.6" strokeLinecap="round" />
              <path d="M3 3 L1 0 M19 3 L21 0 M3 23 L1 26 M19 23 L21 26" fill="none" strokeLinecap="round" strokeWidth="1.5" />
            </g>
          </g>
        </g>
      )
    case 'scan':
      return (
        <g>
          <Buddy cx={18} cy={36} look={2.2} arms="hold" mouth="flat" />
          <Sheet x={46} y={8} w={16} h={22} />
          <path d="M36 22 H56" stroke={ink} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M36 22 H56" stroke={accentSoft} strokeWidth="4" strokeLinecap="round" opacity=".5" />
          <path d="M40 12 H44 M50 12 H54 M40 34 H44 M50 34 H54" stroke={ink} strokeWidth="1.4" strokeLinecap="round" opacity=".55" />
        </g>
      )
    case 'print':
      return (
        <g>
          <Buddy cx={18} cy={38} look={2} arms="hold" mouth="smile" />
          <g transform="translate(36 10)">
            <g className="buddy-prop" stroke={ink} strokeWidth="1.7" strokeLinejoin="round">
              <rect x="3" y="0" width="18" height="6" rx="1.4" fill={white} />
              <rect x="0" y="6" width="24" height="13" rx="2.4" fill={paperDeep} />
              <rect x="4" y="14" width="16" height="12" rx="1.4" fill={white} />
              <circle cx="5.5" cy="11" r="1.3" fill={ink} stroke="none" />
              <path d="M7 20 H17 M7 23 H14" strokeWidth="1.2" opacity=".3" strokeLinecap="round" />
            </g>
          </g>
        </g>
      )
    default:
      return <Buddy cx={32} cy={34} arms="down" mouth="smile" />
  }
}

/** Folder Buddy — plump cream folder mascot with action poses. */
export function ToolMascot({
  pose = 'idle',
  tool,
  size = 56,
  className,
  title,
}: {
  pose?: BuddyPose
  tool?: Pick<ToolMeta, 'slug' | 'name' | 'category' | 'tags'>
  size?: number
  className?: string
  title?: string
}) {
  const p = tool ? buddyPose(tool) : pose
  const delay = ((p.charCodeAt(0) + p.length * 3) % 8) * 0.28
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={cn('buddy-mascot shrink-0 text-accent', className)}
      style={{ ['--buddy-delay' as string]: `${delay}s` }}
      role="img"
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {/* Scale in so outstretched arms/props aren't clipped by the viewBox */}
      <g transform="translate(32 32) scale(0.84) translate(-32 -32)">
        <PoseArt pose={p} />
      </g>
    </svg>
  )
}

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'

type Meme = {
  href: string
  name: string
  prompt: string
  response: string
  footer: string
}

const MEMES: Meme[] = [
  {
    href: '/claude-code/',
    name: 'Claude Code Generator',
    prompt: 'make this 100x faster',
    response: 'hell no',
    footer: 'Churned for 2s · done 5:18 AM',
  },
]

// Hard-edged ice bands and discs, painted from plain DOM so the glass rims can bend them.
const WALLPAPER_LIGHT = 'linear-gradient(155deg, #e0f2fe 0 22%, #bae6fd 22% 44%, #7dd3fc 44% 64%, #38bdf8 64% 82%, #0ea5e9 82%)'
const WALLPAPER_DARK = 'linear-gradient(155deg, #0b1220 0 22%, #0c2a40 22% 44%, #0c4a6e 44% 64%, #075985 64% 82%, #0369a1 82%)'

function Terminal({ meme }: { meme: Meme }) {
  return (
    <div aria-hidden className="rounded-xl bg-[#141011] px-3.5 pt-3.5 pb-3 font-mono text-[12.5px] leading-[1.6] text-[#f4f4f4]">
      <div className="-mx-1.5 mb-2 truncate rounded-sm bg-[#3b3a3a] px-1.5">
        <span className="text-[#8f8f8f]">&gt; </span>
        {meme.prompt}
      </div>
      <div className="truncate">● {meme.response}</div>
      <div className="mt-2 truncate text-[#a3a3a3]">✻ {meme.footer}</div>
    </div>
  )
}

export default function MemeGrid() {
  return (
    <div className="relative isolate overflow-hidden rounded-3xl p-4 sm:p-8">
      <div aria-hidden className="absolute inset-0 -z-10 dark:hidden" style={{ background: WALLPAPER_LIGHT }} />
      <div aria-hidden className="absolute inset-0 -z-10 hidden dark:block" style={{ background: WALLPAPER_DARK }} />
      <div aria-hidden className="absolute -top-16 -left-10 -z-10 size-56 rounded-full bg-white/70 dark:bg-sky-300/25" />
      <div aria-hidden className="absolute -right-12 -bottom-20 -z-10 size-72 rounded-full bg-sky-600/60 dark:bg-sky-950/80" />
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,320px),1fr))] gap-4">
        {MEMES.map((meme) => (
          <li key={meme.href}>
            <GlassCard role="group" aria-label={meme.name} className="rounded-3xl p-2">
              <Terminal meme={meme} />
              <div className="flex items-center gap-3 px-3 pt-3 pb-2">
                <h2 className="flex-1 text-base font-semibold tracking-tight">{meme.name}</h2>
                <GlassButton asChild material="tinted" className="bg-sky-700 text-white dark:bg-sky-400 dark:text-sky-950">
                  <a href={meme.href}>Open</a>
                </GlassButton>
              </div>
            </GlassCard>
          </li>
        ))}
      </ul>
    </div>
  )
}

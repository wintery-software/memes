import { GlassButton } from '@/components/liquid-glass/glass-button'

// Each meme brings its own tile colours: five hard bands plus two discs, light and dark.
type Palette = {
  light: string[]
  dark: string[]
  disc: { light: [string, string]; dark: [string, string] }
}

// A tile is either generated bands or an image (served from /public, same origin so the glass can see it).
type Cover = { palette: Palette } | { image: { light: string; dark?: string } }

type Meme = {
  href: string
  name: string
  prompt: string
  response: string
  footer: string
  cover: Cover
}

const MEMES: Meme[] = [
  {
    href: '/claude-code/',
    name: 'Claude Code Generator',
    prompt: 'make this 100x faster',
    response: 'hell no',
    footer: 'Churned for 2s · done 5:18 AM',
    cover: { image: { light: '/memes/claude-code-light.svg', dark: '/memes/claude-code-dark.svg' } },
  },
  {
    href: '/button/',
    name: 'Button',
    prompt: 'what does this button do',
    response: 'yes',
    footer: 'Mulled for 9h · done 4:04 AM',
    cover: {
      palette: {
        light: ['#fde9dc', '#fbd5c1', '#f7bba0', '#f2967c', '#e5484d'],
        dark: ['#241413', '#311816', '#3f1c1a', '#51201f', '#6e2629'],
        disc: { light: ['#fff4ec', '#e5484d'], dark: ['#3a1b19', '#a8383c'] },
      },
    },
  },
]

const COL = 'mx-auto w-full max-w-[880px] px-[max(5vw,16px)]'

function bands(c: string[]) {
  return `linear-gradient(155deg, ${c[0]} 0 22%, ${c[1]} 22% 44%, ${c[2]} 44% 64%, ${c[3]} 64% 82%, ${c[4]} 82%)`
}

// Painted from plain DOM so the glass button on top can bend it.
function Wallpaper({ p }: { p: Palette }) {
  return (
    <>
      <div aria-hidden className="absolute inset-0 -z-10 dark:hidden" style={{ background: bands(p.light) }} />
      <div aria-hidden className="absolute inset-0 -z-10 hidden dark:block" style={{ background: bands(p.dark) }} />
      <div aria-hidden className="absolute -top-16 -left-10 -z-10 size-56 rounded-full dark:hidden" style={{ background: p.disc.light[0] }} />
      <div aria-hidden className="absolute -top-16 -left-10 -z-10 hidden size-56 rounded-full dark:block" style={{ background: p.disc.dark[0] }} />
      <div aria-hidden className="absolute -right-12 -bottom-20 -z-10 size-72 rounded-full dark:hidden" style={{ background: p.disc.light[1] }} />
      <div aria-hidden className="absolute -right-12 -bottom-20 -z-10 hidden size-72 rounded-full dark:block" style={{ background: p.disc.dark[1] }} />
    </>
  )
}

function Backdrop({ cover }: { cover: Cover }) {
  if ('palette' in cover) return <Wallpaper p={cover.palette} />
  const { light, dark } = cover.image
  const img = 'absolute inset-0 -z-10 size-full object-cover'
  return (
    <>
      <img src={light} alt="" className={dark ? `${img} dark:hidden` : img} />
      {dark && <img src={dark} alt="" className={`${img} hidden dark:block`} />}
    </>
  )
}

function Terminal({ meme }: { meme: Meme }) {
  return (
    <div aria-hidden className="w-full max-w-md rounded-2xl bg-[#141011] px-4 pt-4 pb-3.5 font-mono text-[14px] leading-[1.6] text-[#f4f4f4] sm:text-[15px]">
      <div className="-mx-1.5 mb-2 truncate rounded-sm bg-[#3b3a3a] px-1.5">
        <span className="text-[#8f8f8f]">&gt; </span>
        {meme.prompt}
      </div>
      <div className="truncate">● {meme.response}</div>
      <div className="mt-2 truncate text-[#a3a3a3]">✻ {meme.footer}</div>
    </div>
  )
}

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <main className={`${COL} flex-1 pt-[clamp(48px,9vw,104px)] pb-14`}>
        <h1 className="mb-8 text-[clamp(36px,6vw,56px)] leading-none font-semibold tracking-[-0.03em]">Memes</h1>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-x-6 gap-y-8">
          {MEMES.map((m) => (
            <li key={m.href}>
              <div className="relative isolate grid aspect-[4/3] sm:aspect-[16/10] place-items-center overflow-hidden rounded-3xl p-6 sm:p-12">
                <Backdrop cover={m.cover} />
                <Terminal meme={m} />
                <div className="absolute right-4 bottom-4">
                  <GlassButton asChild size="md" material="clear">
                    <a href={m.href} aria-label={`Open ${m.name}`}>
                      Open
                    </a>
                  </GlassButton>
                </div>
              </div>
              <h2 className="mt-3 px-1 text-lg font-semibold tracking-tight">{m.name}</h2>
            </li>
          ))}
        </ul>
      </main>
      <footer className={`${COL} pb-10`}>
        <div className="border-t border-slate-200 pt-5 text-[13px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <a href="https://wintery.io" className="underline-offset-[3px] hover:text-slate-900 hover:underline dark:hover:text-slate-100">
            wintery.io
          </a>
        </div>
      </footer>
    </div>
  )
}

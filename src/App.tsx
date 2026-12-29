import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const paths = {
  home: 'M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M16 8l-2.5 5.5L8 16l2.5-5.5L16 8z',
  trend: 'm2 17 7-7 4 4 8-8m-6 0h6v6',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M12 6v6l4 2',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-2-12a4 4 0 0 1 0 8M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
  library: 'M4 5v14M9 5v14m5-13 5 13',
  upload: 'M12 16V3m-5 5 5-5 5 5M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0zm-2 5 5 5',
  bell: 'M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0',
  chevron: 'm9 18 6-6-6-6',
  down: 'm6 9 6 6 6-6',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  play: 'm8 5 12 7-12 7z',
  plus: 'M12 5v14M5 12h14',
  check: 'm5 12 4 4L19 6',
  close: 'm6 6 12 12M6 18 18 6',
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  music: 'M9 18V5l12-2v13M9 18a3 2 0 1 1-6 0 3 2 0 0 1 6 0zm12-2a3 2 0 1 1-6 0 3 2 0 0 1 6 0z',
} as const
type IconName = keyof typeof paths
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={name === 'play' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={paths[name]} /></svg>
}

type Video = { id: string; title: string; artist: string; genre: string; views: string; time: string; place: string }
const featured: Video = { id: 'hero', title: 'Maputo à Noite', artist: 'Kito Mavuma', genre: 'Afrobeats', views: '128 mil', time: '3:48', place: 'Maputo' }
const videos: Video[] = [
  { id: 'video-1', title: 'Sol de Maputo', artist: 'Naya Matola', genre: 'Afrobeats', views: '94 mil', time: '3:42', place: 'Maputo' },
  { id: 'video-2', title: 'Pulso da Cidade', artist: 'DJ Nélio Mavu', genre: 'Amapiano', views: '76 mil', time: '4:18', place: 'Matola' },
  { id: 'video-3', title: 'Raiz', artist: 'Luma Nhambe', genre: 'Marrabenta', views: '61 mil', time: '3:56', place: 'Inhambane' },
  { id: 'video-4', title: 'Sem Travões', artist: 'Zeno Mabote', genre: 'Hip-Hop', views: '53 mil', time: '3:21', place: 'Beira' },
  { id: 'video-5', title: 'Maré de Verão', artist: 'Colectivo Maré', genre: 'Afrobeats', views: '12 mil', time: '3:28', place: 'Pemba' },
  { id: 'video-6', title: 'Tambor da Terra', artist: 'Tino Macuácua', genre: 'Tradicional', views: '8,4 mil', time: '4:02', place: 'Chókwè' },
  { id: 'video-7', title: 'Só Nós Dois', artist: 'Mila Nacua', genre: 'Kizomba', views: '6,7 mil', time: '3:35', place: 'Quelimane' },
  { id: 'video-8', title: 'Longe do Ruído', artist: 'Beni Tava', genre: 'R&B', views: '4,9 mil', time: '3:14', place: 'Nampula' },
]
const genres = ['Tudo', 'Afrobeats', 'Marrabenta', 'Amapiano', 'Hip-Hop', 'Kizomba', 'R&B', 'Tradicional']
const categories = [
  ['Afrobeats', 'bg-[#452324] text-[#ffc3b7]'], ['Marrabenta', 'bg-[#1d392e] text-[#a0dfbc]'],
  ['Amapiano', 'bg-[#342b4d] text-[#e2ccff]'], ['Hip-Hop', 'bg-[#49331d] text-[#ffda9e]'],
  ['Kizomba', 'bg-[#44263a] text-[#ffd1e9]'], ['R&B', 'bg-[#23374a] text-[#c1e1ff]'], ['Tradicional', 'bg-[#3c371d] text-[#ffeb95]'],
]
const nav = [
  { id: 'inicio', label: 'Início', icon: 'home' }, { id: 'explorar', label: 'Explorar', icon: 'compass' },
  { id: 'tendencias', label: 'Em alta', icon: 'trend' }, { id: 'recentes', label: 'Adicionados recentemente', icon: 'clock' },
  { id: 'artistas', label: 'Artistas', icon: 'users' }, { id: 'biblioteca', label: 'Biblioteca', icon: 'library' },
  { id: 'carregar', label: 'Carregar', icon: 'upload' }, { id: 'perfil', label: 'Perfil', icon: 'user' },
] as const
const mobileNav = [nav[0], nav[1], nav[6], nav[5], nav[7]]
type NavItem = typeof nav[number]
type Panel = 'biblioteca' | 'carregar' | 'perfil' | 'notificacoes'
const asset = (file: string) => `${import.meta.env.BASE_URL}media/${file}`
const thumb = (video: Video) => asset(`${video.id}.webp`)
const matchable = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-bold text-[#08090b] hover:bg-[#ff4950] active:bg-[#ff777b] transition-colors'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#171416]/85 px-4 text-sm font-semibold hover:bg-elevated transition-colors'
const iconButton = 'relative inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-elevated hover:text-ink'

function Picture({ src, className = '' }: { src: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div className={`grid place-items-center bg-elevated text-muted ${className}`} aria-hidden="true"><Icon name="music" size={30} /></div>
    : <img src={src} alt="" className={`object-cover ${className}`} onError={() => setFailed(true)} />
}

function Brand({ onClick }: { onClick: () => void }) {
  return <button type="button" onClick={onClick} aria-label="MozTube — Início" className="flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg text-left">
    <Picture src={asset('logo-original.png')} className="size-10 rounded-lg bg-white object-contain md:size-11" />
    <span className="text-[23px] font-extrabold tracking-[-.075em]">Moz<span className="text-[#ff4249]">Tube</span></span>
  </button>
}

function VideoCard({ video, onSelect }: { video: Video; onSelect: (v: Video) => void }) {
  return <article className="min-w-0">
    <button type="button" onClick={() => onSelect(video)} className="group block w-full rounded-xl text-left">
      <span className="relative block aspect-video overflow-hidden rounded-xl bg-surface">
        <Picture src={thumb(video)} className="size-full transition-transform duration-300 group-hover:scale-105" />
        <span className="absolute inset-0 grid place-items-center bg-black/35 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><span className="grid size-11 place-items-center rounded-full bg-brand text-[#08090b]"><Icon name="play" size={19} /></span></span>
        <span className="absolute right-2 bottom-2 rounded bg-black/90 px-1.5 py-0.5 text-xs font-semibold tabular-nums">{video.time}</span>
      </span>
      <h3 className="mt-2.5 text-[15px] leading-snug font-bold break-words group-hover:text-[#ff5b61]">{video.title}</h3>
      <p className="mt-1 text-sm leading-snug text-muted">{video.artist}</p>
      <p className="mt-1 text-sm leading-snug text-muted">{video.views} visualizações</p>
    </button>
  </article>
}

function Section({ id, title, icon, action, children }: { id: string; title: string; icon: IconName; action?: () => void; children: ReactNode }) {
  return <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-42 lg:scroll-mt-24">
    <div className="mb-3 flex min-h-11 items-center justify-between gap-2">
      <h2 id={`${id}-titulo`} className="flex items-center gap-2.5 text-xl leading-tight font-extrabold tracking-[-.035em] sm:text-[25px]"><span className={icon === 'trend' ? 'text-[#ff5157]' : icon === 'clock' ? 'text-[#ffc928]' : 'text-[#53d28c]'}><Icon name={icon} size={22} /></span>{title}</h2>
      {action && <button type="button" onClick={action} className="flex min-h-11 shrink-0 items-center gap-1.5 rounded text-sm font-semibold text-muted hover:text-ink">Ver todos <Icon name="arrow" size={16} /></button>}
    </div>
    {children}
  </section>
}

function Dialog({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { dialog?.close(); document.body.style.overflow = overflow }
  }, [])
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={close} onClick={e => { if (e.target === e.currentTarget) close() }} className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-2xl border border-line bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/75">
    <div className="p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3"><h2 id="dialog-title" className="text-xl font-extrabold tracking-tight sm:text-2xl">{title}</h2><button autoFocus onClick={close} aria-label="Fechar" className={iconButton}><Icon name="close" /></button></div>
      {children}
    </div>
  </dialog>
}

const grid = 'grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-4 md:grid-cols-3 xl:grid-cols-4 xl:gap-x-5'
const panels = { biblioteca: 'A tua biblioteca', carregar: 'Carregar vídeo', perfil: 'O teu perfil', notificacoes: 'Notificações' }

export default function App() {
  const [active, setActive] = useState('inicio')
  const [genre, setGenre] = useState('Tudo')
  const [query, setQuery] = useState('')
  const [collection, setCollection] = useState<'tendencias' | 'recentes' | null>(null)
  const [slide, setSlide] = useState(0)
  const [selected, setSelected] = useState<Video | null>(null)
  const [panel, setPanel] = useState<Panel | null>(null)
  const [saved, setSaved] = useState<Video[]>([])
  const [notice, setNotice] = useState(true)
  const [videoError, setVideoError] = useState(false)
  const [status, setStatus] = useState('')
  const slides = [featured, videos[0], videos[2]]
  const hero = slides[slide]
  const filtered = Boolean(query.trim() || genre !== 'Tudo' || collection)
  const resultSource = collection === 'tendencias' ? videos.slice(0, 4) : collection === 'recentes' ? videos.slice(4) : [featured, ...videos]
  const results = resultSource.filter(v => (genre === 'Tudo' || v.genre === genre) && matchable(`${v.title} ${v.artist} ${v.genre} ${v.place}`).includes(matchable(query.trim())))
  const close = () => { setSelected(null); setPanel(null) }
  const openVideo = (video: Video) => { setPanel(null); setVideoError(false); setSelected(video) }
  const isSaved = (video: Video) => saved.some(item => item.id === video.id)
  function toggleSaved(video: Video) {
    const exists = isSaved(video)
    setSaved(exists ? saved.filter(item => item.id !== video.id) : [...saved, video])
    setStatus(exists ? `${video.title} foi removido da biblioteca.` : `${video.title} foi guardado na biblioteca.`)
  }
  function scrollTo(id: string) {
    requestAnimationFrame(() => {
      if (id === 'inicio') window.scrollTo({ top: 0 })
      else document.getElementById(id)?.scrollIntoView({ block: 'start' })
    })
  }
  function navigate(id: string) {
    if (id === 'biblioteca' || id === 'carregar' || id === 'perfil' || id === 'notificacoes') {
      setPanel(id)
      if (id === 'notificacoes') setNotice(false)
      return
    }
    setQuery(''); setGenre('Tudo'); setCollection(null); setActive(id); scrollTo(id)
  }
  function filterGenre(value: string) {
    setGenre(value); setCollection(null); setActive(value === 'Tudo' && !query.trim() ? 'inicio' : 'explorar'); scrollTo('inicio')
  }
  function showCollection(value: 'tendencias' | 'recentes') {
    setCollection(value); setGenre('Tudo'); setQuery(''); setActive(value); scrollTo('inicio')
  }
  const renderCards = (items: Video[]) => <div className={grid}>{items.map(video => <VideoCard key={video.id} video={video} onSelect={openVideo} />)}</div>
  const desktopNav = (item: NavItem) => {
    const current = (panel ?? active) === item.id
    return <button key={item.id} aria-current={current ? 'page' : undefined} onClick={() => navigate(item.id)} className={`relative flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-semibold ${current ? 'bg-[#2b171d] text-[#ff6268] before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-full before:bg-brand' : 'text-muted hover:bg-elevated hover:text-ink'}`}><Icon name={item.icon} size={19} />{item.label}</button>
  }

  return <div className="min-h-screen bg-base text-ink">
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-55 flex-col border-r border-line bg-shell lg:flex">
      <div className="flex h-[74px] items-center border-b border-line px-5"><Brand onClick={() => navigate('inicio')} /></div>
      <nav aria-label="Navegação principal" className="flex-1 overflow-y-auto px-3.5 py-5">
        <p className="mb-2 px-3 text-sm font-bold tracking-wider text-muted">Menu</p>
        <div className="space-y-1">{nav.slice(0, 5).map(desktopNav)}</div>
        <div className="my-5 border-t border-line" />
        <p className="mb-2 px-3 text-sm font-bold tracking-wider text-muted">A tua área</p>
        <div className="space-y-1">{nav.slice(5, 7).map(desktopNav)}</div>
      </nav>
      <div className="mx-4 mb-5 rounded-xl border border-line bg-surface p-3.5">
        <div aria-hidden="true" className="mb-2.5 flex h-4 items-end gap-0.75">{[6, 10, 16, 11, 7, 12, 5].map((height, index) => <span key={index} className="w-0.75 rounded-full" style={{ height, backgroundColor: ['#f20d16', '#f20d16', '#ffc928', '#ffc928', '#00a651', '#00a651', '#00a651'][index] }} />)}</div>
        <p className="text-sm font-bold">O som de Moçambique</p>
        <p className="mt-1 text-sm leading-snug text-muted">Da nossa terra para o mundo.</p>
      </div>
    </aside>

    <div className="lg:ml-55">
      <header className="sticky top-0 z-20 border-b border-line bg-shell">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-2.5 sm:flex-nowrap sm:px-7 lg:h-[74px] lg:px-8">
          <div className="lg:hidden"><Brand onClick={() => navigate('inicio')} /></div>
          <form role="search" onSubmit={event => { event.preventDefault(); scrollTo('inicio') }} className="order-3 flex h-11 w-full items-center gap-2.5 rounded-lg border border-line bg-surface pl-3 text-muted focus-within:border-[#ff6268] sm:order-0 sm:w-auto sm:max-w-[470px] sm:flex-1">
            <Icon name="search" size={19} /><input type="search" aria-label="Pesquisar vídeos, artistas ou géneros" placeholder="Pesquisar vídeos, artistas ou géneros" value={query} onChange={e => { setQuery(e.target.value); setCollection(null); setActive(e.target.value.trim() || genre !== 'Tudo' ? 'explorar' : 'inicio'); scrollTo('inicio') }} className="h-full min-w-0 flex-1 rounded bg-transparent pr-3 text-sm text-ink outline-none! placeholder:text-muted" />
          </form>
          <div className="flex shrink-0 items-center gap-1 sm:gap-3">
            <button onClick={() => navigate('notificacoes')} aria-label={notice ? 'Notificações: uma por ler' : 'Notificações'} className={iconButton}><Icon name="bell" />{notice && <span className="absolute top-2.5 right-2.5 size-2 rounded-full border border-shell bg-brand" />}</button>
            <div className="hidden h-7 w-px bg-line sm:block" />
            <button onClick={() => navigate('perfil')} aria-label="Perfil de visitante" className="flex min-h-11 items-center gap-2 rounded-lg px-1 text-muted hover:text-ink"><span className="grid size-8 place-items-center rounded-full border border-[#743c49] bg-[#452530] text-[#ffc4cc]"><Icon name="user" size={15} /></span><span className="hidden sm:block"><Icon name="down" size={15} /></span></button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] px-4 pt-4 pb-26 sm:px-7 sm:pt-5 lg:px-8 lg:pb-10">
        <nav aria-label="Filtrar por género musical" className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:-mx-0 sm:px-0 lg:mb-5">
          {genres.map(value => <button key={value} aria-pressed={genre === value} onClick={() => filterGenre(value)} className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors ${genre === value ? 'border-brand bg-brand text-[#08090b]' : 'border-line bg-surface text-ink hover:bg-elevated'}`}>{value}</button>)}
        </nav>

        {filtered ? <Section id="resultados" icon="search" title={collection === 'tendencias' ? 'Em alta' : collection === 'recentes' ? 'Adicionados recentemente' : query.trim() ? 'Resultados da pesquisa' : genre}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4"><p className="text-sm text-muted" role="status">{results.length} {results.length === 1 ? 'vídeo encontrado' : 'vídeos encontrados'}{query.trim() && ` para «${query.trim()}»`}</p><button className="min-h-11 rounded text-sm font-semibold text-[#ff6268] hover:text-ink" onClick={() => navigate('inicio')}>Voltar ao início</button></div>
          {results.length ? renderCards(results) : <div className="rounded-xl border border-line bg-surface p-6 text-muted">Não encontrámos vídeos. Experimenta outro título, artista ou género.</div>}
        </Section> : <>
          <section aria-labelledby="destaque" className="relative isolate flex min-h-[398px] items-end overflow-hidden rounded-2xl border border-white/10 bg-[#221014] sm:min-h-[355px] sm:items-center lg:min-h-[370px] xl:min-h-[385px]">
            <Picture key={hero.id} src={thumb(hero)} className={`absolute inset-0 -z-20 size-full ${hero.id === 'hero' ? 'object-[68%_center] sm:object-[center_42%]' : 'object-[70%_center]'}`} />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#0b090e_5%,rgba(14,8,12,.92)_26%,rgba(14,8,12,.09)_85%)] sm:bg-[linear-gradient(90deg,#10090e_0%,rgba(16,9,14,.96)_20%,rgba(16,9,14,.68)_42%,rgba(16,9,14,.05)_78%)]" />
            <div className="w-full max-w-[560px] px-5 pt-24 pb-16 sm:px-9 sm:py-10 lg:px-10">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#ff777b]/35 bg-[#411a22] px-3 py-1.5 text-xs font-extrabold tracking-[.15em] text-[#ffb0b3] uppercase"><span className="size-1.5 rounded-full bg-brand" /> Em destaque</div>
              <p className="mb-2 text-sm font-bold text-[#ffc928]">{hero.genre} <span className="mx-1 text-ink">·</span> Moçambique</p>
              <h1 id="destaque" className="text-[clamp(2.4rem,5.2vw,4.25rem)] leading-[1.04] font-extrabold tracking-[-.064em]">{hero.title}</h1>
              <p className="mt-2.5 text-base font-bold sm:text-lg">{hero.artist}</p>
              <p className="mt-2 max-w-[390px] text-sm leading-relaxed text-[#e1d9dd] sm:text-base">{slide === 0 ? 'Quando as luzes se acendem, Maputo encontra o seu ritmo.' : slide === 1 ? 'A luz dourada da cidade dá o tom a este encontro com o Índico.' : 'Uma viagem pelas origens da marrabenta, com os olhos no futuro.'}</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <button type="button" className={primary} onClick={() => openVideo(hero)}><Icon name="play" size={17} /> Ver agora</button>
                <button type="button" className={secondary} aria-pressed={isSaved(hero)} onClick={() => toggleSaved(hero)}><Icon name={isSaved(hero) ? 'check' : 'plus'} size={18} /> {isSaved(hero) ? 'Guardado' : 'Guardar'}</button>
              </div>
            </div>
            <div aria-label="Escolher destaque" className="absolute bottom-1 left-3 flex sm:right-5 sm:bottom-2 sm:left-auto">
              {slides.map((item, index) => <button key={item.id} aria-label={`Destacar ${item.title}`} aria-pressed={slide === index} onClick={() => setSlide(index)} className="grid size-11 place-items-center rounded-full"><span className={`h-1.5 rounded-full ${slide === index ? 'w-6 bg-brand' : 'w-2 bg-white/70 hover:bg-white'}`} /></button>)}
            </div>
          </section>

          <div className="mt-5 space-y-7 sm:mt-6 sm:space-y-8">
            <Section id="tendencias" icon="trend" title="Em alta" action={() => showCollection('tendencias')}>{renderCards(videos.slice(0, 4))}</Section>
            <Section id="recentes" icon="clock" title="Adicionados recentemente" action={() => showCollection('recentes')}>{renderCards(videos.slice(4))}</Section>
            <Section id="artistas" icon="users" title="Artistas moçambicanos">
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">{[featured, ...videos.slice(0, 5)].map(video => <button key={video.id} onClick={() => { setQuery(video.artist); setActive('explorar'); scrollTo('inicio') }} className="flex min-w-0 flex-col items-center gap-2 rounded-xl border border-line bg-surface p-4 text-center hover:bg-elevated">
                <Picture src={thumb(video)} className={`size-18 rounded-full sm:size-20 ${video.id === 'hero' ? 'object-[76%_center]' : 'object-center'}`} /><span className="text-sm font-bold">{video.artist}</span><span className="text-sm text-muted">{video.place}</span>
              </button>)}</div>
            </Section>
            <Section id="explorar" icon="grid" title="Explorar por género">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">{categories.map(([name, theme]) => <button key={name} onClick={() => filterGenre(name)} className={`relative isolate flex min-h-20 items-center justify-between overflow-hidden rounded-xl border border-white/10 px-4 text-left text-base font-extrabold hover:border-current ${theme}`}><span>{name}</span><Icon name="chevron" size={18} /><span aria-hidden="true" className="pointer-events-none absolute -right-1 -bottom-4 -z-10 rotate-[-14deg] opacity-10"><Icon name="music" size={78} /></span></button>)}</div>
            </Section>
            <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-5 text-sm text-muted"><span>MozTube · O som de Moçambique</span><span>Catálogo de demonstração</span></footer>
          </div>
        </>}
      </main>
    </div>

    <nav aria-label="Navegação móvel" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-shell px-1 pt-1 pb-[max(.25rem,env(safe-area-inset-bottom))] lg:hidden">
      {mobileNav.map(item => <button key={item.id} aria-current={(panel ?? active) === item.id ? 'page' : undefined} onClick={() => navigate(item.id)} className={`flex min-h-[58px] min-w-0 flex-col items-center justify-center gap-1 rounded-lg text-sm font-semibold ${item.id === (panel ?? active) ? 'text-[#ff6268]' : 'text-muted hover:text-ink'}`}><span className={item.id === 'carregar' ? 'grid size-7 place-items-center rounded-lg bg-[#391b24] text-[#ff8b90]' : ''}><Icon name={item.icon} size={19} /></span>{item.label}</button>)}
    </nav>

    <p className="sr-only" role="status">{status}</p>
    {selected && <Dialog key={selected.id} title={selected.title} close={close}>
      {videoError ? <div className="relative aspect-video overflow-hidden rounded-xl"><Picture src={thumb(selected)} className="size-full" /><p className="absolute inset-x-0 bottom-0 bg-black/90 p-3 text-sm">A prévia não está disponível neste dispositivo.</p></div> : <video className="aspect-video w-full rounded-xl bg-black" aria-label={`Prévia visual de ${selected.title}, sem som`} controls autoPlay={!window.matchMedia('(prefers-reduced-motion: reduce)').matches} muted playsInline poster={thumb(selected)} src={asset(`${selected.id}.mp4`)} onError={() => setVideoError(true)} />}
      <p className="mt-4 font-bold">{selected.artist}</p>
      <p className="mt-1 text-sm text-muted">{selected.genre} · {selected.views} visualizações</p>
      <p className="mt-2 text-sm text-muted">Prévia visual de demonstração, sem som.</p>
      <button className={`${secondary} mt-4`} aria-pressed={isSaved(selected)} onClick={() => toggleSaved(selected)}><Icon name={isSaved(selected) ? 'check' : 'plus'} size={18} /> {isSaved(selected) ? 'Guardado' : 'Guardar na biblioteca'}</button>
    </Dialog>}
    {panel && <Dialog key={panel} title={panels[panel]} close={close}>
      {panel === 'biblioteca' && <><p className="mb-4 text-sm text-muted">Os teus vídeos guardados ficam disponíveis apenas enquanto esta página estiver aberta.</p>{saved.length ? <div className="grid grid-cols-2 gap-4">{saved.map(video => <VideoCard key={video.id} video={video} onSelect={openVideo} />)}</div> : <p className="rounded-lg bg-elevated p-4 text-sm">Ainda não guardaste nenhum vídeo.</p>}</>}
      {panel === 'carregar' && <p className="text-sm leading-relaxed text-muted">O carregamento de vídeos ainda não está disponível nesta fase. Entretanto, podes explorar o catálogo de demonstração.</p>}
      {panel === 'perfil' && <><p className="font-bold">Visitante</p><p className="mt-2 text-sm leading-relaxed text-muted">Estás a explorar o MozTube sem conta, em modo de demonstração.</p></>}
      {panel === 'notificacoes' && <div className="rounded-lg bg-elevated p-4"><p className="text-sm font-bold">O MozTube dá-te as boas-vindas!</p><p className="mt-1 text-sm text-muted">Descobre novos ritmos e guarda os teus vídeos favoritos durante esta sessão.</p></div>}
    </Dialog>}
  </div>
}

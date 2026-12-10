import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

const ASSETS = '/assets/brand'
const LINKEDIN = 'https://www.linkedin.com/company/silverback-mobility/'

const messages = [
  {
    title: <>FIRST TIME IN THE WORLD</>,
    subtitle: 'NOVELTY IN BATTERY EXCHANGE',
    motif: 'battery',
    backdrop: 'bike-silhouette-front.jpg',
    imageAlt: 'Front view of the Silverback Neo Black motorcycle',
  },
  {
    title: <>WE’RE CHANGING THE WAY THE WORLD THINKS ABOUT ELECTRIC VEHICLES.</>,
    subtitle: '',
    motif: 'current',
    backdrop: 'bike-dark-room.jpg',
    imageAlt: 'Silverback electric motorcycle in a dark showroom',
  },
  {
    title: <>OUTDOOR COOLING FOR HOTTER CITIES</>,
    subtitle: 'SMART MECHANICAL COOLING. SHADED SPACES. COOLER RIDES. A GREENER TOMORROW.',
    motif: 'canopy',
    backdrop: 'station-tree.webp',
    imageAlt: 'Shaded Silverback mobility station with battery exchange cabinets',
  },
]

function Wordmark() {
  return (
    <a className="wordmark" href="#top" aria-label="Silverback Mobility — back to start">
      <img className="wordmark__mark" src={`${ASSETS}/logo-mark.png`} alt="" />
      <img className="wordmark__logo" src={`${ASSETS}/logo-wordmark.png`} alt="Silverback" />
    </a>
  )
}

function Header() {
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const header = headerRef.current
    if (!header) return

    const root = document.documentElement
    const updateHeaderHeight = () => {
      root.style.setProperty('--site-header-height', `${header.getBoundingClientRect().height}px`)
    }
    updateHeaderHeight()

    const observer = new ResizeObserver(updateHeaderHeight)
    observer.observe(header, { box: 'border-box' })
    return () => {
      observer.disconnect()
      root.style.removeProperty('--site-header-height')
    }
  }, [])

  return (
    <header className="site-header" ref={headerRef}>
      <Wordmark />
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#messages">VISION</a>
        <a href="#station">ECOSYSTEM</a>
        <a href="#vehicle-lineup">VEHICLES</a>
        <a href="#fleet">FLEET</a>
        <a href="#film">FILM</a>
      </nav>
      <a className="nav-cta" href="#connect">PARTNER WITH US <span aria-hidden="true">↗</span></a>
    </header>
  )
}

function Hero({
  introKey,
  introDone,
  onSkip,
}: {
  introKey: number
  introDone: boolean
  onSkip: () => void
}) {
  const [imageFailed, setImageFailed] = useState(false)
  return (
    <section className={`hero${introDone ? ' hero--done' : ''}`} id="top" aria-label="Silverback cinematic introduction" onPointerMove={handleParallax}>
      <a className="skip-link" href="#redefining" onClick={onSkip}>Skip intro</a>
      <a className="hero-logo" href="#redefining" aria-label="Silverback — Conquer Every Terrain">
        <img src={`${ASSETS}/logo-alt.png`} alt="Silverback — Conquer Every Terrain" />
      </a>
      <a href="#fleet" className="hero-corner" aria-label="Silverback — explore fleet partnerships">
        <SafeImage src={`${ASSETS}/logo-wordmark.png`} alt="" className="h-4 w-auto object-contain md:h-5" eager />
        <span>CONQUER EVERY TERRAIN</span>
      </a>
      <div className="dream-room" key={introKey} aria-hidden="true">
        <div className="dream-window">
          {imageFailed ? <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice"><rect width="800" height="500" fill="#20271b" /><path d="M0 400 180 200 420 350 620 180 800 400" fill="#424e32" /><circle cx="600" cy="100" r="55" fill="#a7ae87" /></svg> :
            <img className="dream-view" src={`${ASSETS}/station-exterior.webp`} alt="" fetchPriority="high" onError={() => setImageFailed(true)} />}
          <span className="dream-haze" />
          <div className="dream-blinds">
            {Array.from({ length: 11 }, (_, index) => <span key={index} style={{ '--i': index } as React.CSSProperties} />)}
          </div>
          <span className="dream-mullion dream-mullion--v" />
          <span className="dream-glare" />
        </div>
        <span className="eyelid eyelid--top" />
        <span className="eyelid eyelid--bottom" />
      </div>
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-content">
        <div className="hero-copy">
          <p className="eyebrow"><span /> SILVERBACK MOBILITY</p>
          <p className="hero-tagline">Somewhere between a dream and tomorrow.</p>
          <h1>GET READY<span>.</span></h1>
          <p className="hero-deck">Refresh, Energise and Swap in under 5 minutes.</p>
          <a className="hero-action" href="#redefining" onClick={onSkip}>Explore the concept <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-meta">
          <p><span aria-hidden="true" /> 01 / THE MOBILITY HUB</p>
          <ImageDisclosure>AI-enhanced visual output. Original design may vary by country specifications and deployment requirements.</ImageDisclosure>
        </div>
      </div>
    </section>
  )
}

function handleParallax(event: React.PointerEvent<HTMLElement>) {
  if (event.pointerType === 'touch') return
  setParallaxPosition(event.currentTarget, event.clientX, event.clientY)
}

function setParallaxPosition(element: HTMLElement, clientX: number, clientY: number) {
  const rect = element.getBoundingClientRect()
  const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
  const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height))
  element.style.setProperty('--mx', String(x * 2 - 1))
  element.style.setProperty('--my', String(y * 2 - 1))
}

function SignalMark({ type }: { type: string }) {
  if (type === 'battery') {
    return (
      <div className="signal signal--battery" aria-hidden="true">
        <div className="signal__rail"><i /><i /><i /></div>
        <div className="battery-outline"><span /><span /><span /><span /></div>
        <div className="battery-port"><i /><i /><i /></div>
      </div>
    )
  }
  if (type === 'current') {
    return (
      <div className="signal signal--current" aria-hidden="true">
        <div className="current-ring current-ring--one" />
        <div className="current-ring current-ring--two" />
        <div className="current-ring current-ring--three" />
        <span className="current-core" />
      </div>
    )
  }
  return (
    <div className="signal signal--canopy" aria-hidden="true">
      <span className="canopy-roof" />
      <span className="canopy-leg canopy-leg--left" />
      <span className="canopy-leg canopy-leg--right" />
      <span className="canopy-floor" />
      <span className="canopy-air" />
    </div>
  )
}

function MessageSequence({
  stageRef,
  activeMessage,
  setActiveMessage,
  isTouching,
  setIsTouching,
}: {
  stageRef: (node: HTMLDivElement | null) => void
  activeMessage: number
  setActiveMessage: (value: number) => void
  isTouching: boolean
  setIsTouching: (value: boolean) => void
}) {
  const swipeStart = useRef<{ id: number; x: number; y: number } | null>(null)
  const sectionTouches = useRef(new Set<number>())
  const endTouch = (event: React.TouchEvent<HTMLElement>) => {
    for (const touch of Array.from(event.changedTouches)) {
      sectionTouches.current.delete(touch.identifier)
    }
    setIsTouching(sectionTouches.current.size > 0)
  }

  return (
    <section
      className="messages-section"
      id="messages"
      aria-label="Three approved Silverback launch messages"
      onTouchStartCapture={(event) => {
        for (const touch of Array.from(event.changedTouches)) {
          sectionTouches.current.add(touch.identifier)
        }
        setIsTouching(true)
      }}
      onTouchEndCapture={endTouch}
      onTouchCancelCapture={endTouch}
    >
      <div className="messages-content">
        <div className="messages-overline"><span>TRANSMISSION</span><i /><span>{String(activeMessage + 1).padStart(2, '0')} / 03</span></div>
        <div
          className="message-stages"
          ref={stageRef}
          aria-live={isTouching ? 'polite' : 'off'}
          onPointerDown={(event) => {
            if (!event.isPrimary || event.pointerType !== 'touch') return
            swipeStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
          }}
          onPointerUp={(event) => {
            const start = swipeStart.current
            if (!start || start.id !== event.pointerId) return
            swipeStart.current = null
            const x = event.clientX - start.x
            const y = event.clientY - start.y
            if (Math.abs(x) < 36 || Math.abs(x) < Math.abs(y) * 1.35) return
            const next = activeMessage + (x < 0 ? 1 : -1)
            if (next >= 0 && next < messages.length) setActiveMessage(next)
          }}
          onPointerCancel={() => { swipeStart.current = null }}
        >
          {messages.map((message, index) => (
            <div
              key={message.motif}
              className={`message-stage message-stage--${message.motif}${index === activeMessage ? ' is-active' : ''}`}
              aria-hidden={index !== activeMessage}
            >
              <div className="message-art">
                <img className="message-backdrop" src={`${ASSETS}/${message.backdrop}`} alt={message.imageAlt} draggable={false} />
                <span className="message-shade" aria-hidden="true" />
              </div>
              <SignalMark type={message.motif} />
              <div className="message-copy">
                <span className="message-copy__number">0{index + 1}</span>
                <h2>{message.title}</h2>
                {message.subtitle && <p>{message.subtitle}</p>}
              </div>
            </div>
          ))}
        </div>
        <div className="message-controls" role="group" aria-label="Choose launch message" onKeyDown={(event) => {
          if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
          event.preventDefault()
          const next = event.key === 'Home' ? 0 : event.key === 'End' ? 2 : (activeMessage + (event.key === 'ArrowRight' ? 1 : 2)) % 3
          setActiveMessage(next)
          event.currentTarget.querySelectorAll<HTMLButtonElement>('.message-step')[next]?.focus()
        }}>
          <button
            type="button"
            className="message-arrow message-arrow--previous"
            disabled={activeMessage === 0}
            onClick={() => setActiveMessage(activeMessage - 1)}
            aria-label="Previous slide"
          />
          {messages.map((message, index) => (
            <button
              key={message.motif}
              className={`message-step${index === activeMessage ? ' is-active' : ''}`}
              onClick={() => setActiveMessage(index)}
              aria-label={`Show approved message ${index + 1}`}
              aria-pressed={index === activeMessage}
            >
              <span>0{index + 1}</span><i />
            </button>
          ))}
          <button
            type="button"
            className="message-arrow message-arrow--next"
            disabled={activeMessage === messages.length - 1}
            onClick={() => setActiveMessage(activeMessage + 1)}
            aria-label="Next slide"
          />
        </div>
      </div>
    </section>
  )
}

function ImageDisclosure({ children }: { children: ReactNode }) {
  return <p className="image-disclosure">{children}</p>
}

function SafeImage({ src, alt, className, eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? <svg className={className} viewBox="0 0 800 450" role="img" aria-label={alt || 'Silverback visual'}><rect width="800" height="450" fill="#11160c" /><path d="M0 380 800 160M0 410 800 190" stroke="#b2f728" strokeWidth="2" /></svg> : <img src={src} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}

const THEMES = [
  { name: 'THE RIDE', detail: 'An electric two-wheeler concept for the people making deliveries, shift after shift.' },
  { name: 'THE DELIVERY EXPERIENCE', detail: 'A bike built around a working day: picking up orders, carrying them and making the next stop.' },
  { name: 'THE PIT STOP', detail: 'A place for riders to exchange a battery and get back to their route.', scene: 'station-exterior.webp' },
  { name: 'WELFARE', detail: 'Shade and cooler places to take a break between deliveries.', scene: 'station-tree.webp' },
  { name: 'CARE', detail: 'Bring vehicles, battery access and day-to-day support into the same fleet conversation.', scene: 'station-interior.webp' },
]

// Exterior edges only: no internal surfaces, branding, or product details.
const sketchPaths = [
  'M31 159 Q13 172 25 199 Q41 225 85 221 Q112 219 117 202 M48 159 Q53 161 61 164 M60 163 L77 119 Q82 110 95 103 L117 80 M106 83 Q119 70 132 68 M113 71 Q109 55 115 41 Q120 33 116 24 Q118 15 126 12 Q133 31 120 37 M111 103 Q126 91 141 95 Q168 98 194 119 Q208 133 225 130 Q254 127 281 120 Q311 112 347 122 Q361 126 369 145 M366 151 Q358 156 348 158 M345 163 Q362 173 363 191 Q363 206 349 213 M233 182 Q258 188 285 180',
  'M38 167 A36 36 0 1 0 106 181 M57 155 Q77 144 97 160 M70 186 L110 105 Q124 87 135 83 L150 79 M125 79 Q130 70 132 56 Q126 51 133 42 Q141 32 144 44 L142 53 Q137 55 136 61 M124 113 Q140 97 157 99 Q178 101 202 114 Q216 123 219 130 Q240 137 275 127 L291 117 L350 116 M295 113 V52 Q295 48 299 48 L352 46 Q357 46 357 51 V108 M351 122 Q370 135 380 157 M377 171 A36 36 0 1 1 308 164 M117 190 Q138 204 190 203',
]

function BikeSketch({ view }: { view: number }) {
  return (
    <svg className="theme-sketch" viewBox="0 0 400 240" role="img" aria-label={view ? 'Electric delivery bike outer silhouette' : 'Electric bike outer silhouette'}>
      <path className="sketch-base" d={sketchPaths[view]} />
      <path className="sketch-charge" pathLength="1" d={sketchPaths[view]} />
    </svg>
  )
}

function Redefining() {
  const [selected, setSelected] = useState(0)
  const theme = THEMES[selected]
  return (
    <section className="themes-section" id="redefining" aria-labelledby="themes-title">
      <div className="themes-stage">
        <div key={selected} className={`themes-art${theme.scene ? '' : ' themes-art--sketch'}`}>
          {theme.scene ? <SafeImage src={`${ASSETS}/${theme.scene}`} alt="" className="h-full w-full object-cover" eager /> : <BikeSketch view={selected} />}
        </div>
        <div className="themes-copy">
          <p className="eyebrow"><span /> ELECTRIC DELIVERY FLEETS</p>
          <h2 id="themes-title">REDEFINING</h2>
          <div aria-live="polite" className="theme-description">
            <h3>{theme.name}</h3>
            <p>{theme.detail}</p>
          </div>
          <a className="themes-link" href="#fleet">Explore fleet partnerships <span aria-hidden="true">↗</span></a>
        </div>
        <span className="themes-counter" aria-hidden="true">0{selected + 1} / 05</span>
      </div>
      <div className="themes-controls" role="group" aria-label="Explore five fleet themes" onKeyDown={(event) => {
        const offsets = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
        if (!(event.key in offsets) && event.key !== 'Home' && event.key !== 'End') return
        event.preventDefault()
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? THEMES.length - 1 : (selected + offsets[event.key as keyof typeof offsets] + THEMES.length) % THEMES.length
        setSelected(next)
        event.currentTarget.querySelectorAll('button')[next]?.focus()
      }}>
        {THEMES.map(({ name }, index) => (
          <button key={name} type="button" onClick={() => setSelected(index)} aria-pressed={selected === index}>
            <span aria-hidden="true">0{index + 1}</span>{name}
          </button>
        ))}
      </div>
      <ImageDisclosure>AI-enhanced visual output. Original design may vary by country specifications and deployment requirements.</ImageDisclosure>
    </section>
  )
}

function StationReveal() {
  const moveReveal = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) return
    const { clientX, clientY } = event.touches[0]
    setParallaxPosition(event.currentTarget, clientX, clientY)
  }

  const resetReveal = (event: React.SyntheticEvent<HTMLDivElement>) => {
    event.currentTarget.style.removeProperty('--mx')
    event.currentTarget.style.removeProperty('--my')
  }

  return (
    <section className="station-section" id="station" aria-labelledby="station-title">
      <div className="section-heading station-heading">
        <p className="eyebrow"><span /> THE INFRASTRUCTURE BEHIND THE RIDE</p>
        <h2 id="station-title">ENERGY,<br /><em>IN MOTION.</em></h2>
        <p className="section-deck">A connected mobility ecosystem, built around how the work actually moves.</p>
      </div>
      <figure className="station-figure reveal-on-scroll">
        <div
          className="station-image-wrap"
          onPointerMove={handleParallax}
          onPointerLeave={(event) => { if (event.pointerType !== 'touch') resetReveal(event) }}
          onTouchStart={moveReveal}
          onTouchMove={moveReveal}
          onTouchEnd={resetReveal}
          onTouchCancel={resetReveal}
        >
          <img className="station-blur" src={`${ASSETS}/station-interior.webp`} width={2400} height={1193} alt="Silverback mobility hub interior concept, shown as an illustrative render." loading="lazy" />
          <img className="station-lens" src={`${ASSETS}/station-interior.webp`} alt="" aria-hidden="true" loading="lazy" />
          <div className="station-spotlight" aria-hidden="true" />
          <div className="station-image-grid" aria-hidden="true" />
          <span className="image-corner image-corner--left">01 / ENERGY ACCESS</span>
          <span className="image-corner image-corner--right">INFINITYX / STATION CONCEPT</span>
        </div>
        <p className="station-touch-hint">Swipe across the image to reveal details.</p>
        <ImageDisclosure>AI-enhanced visual output. Original station design may vary by country specifications and deployment requirements.</ImageDisclosure>
      </figure>
      <div className="partner-and-cmf">
        <div className="station-brand-copy">
          <span className="micro-label">SILVERBACK MOBILITY</span>
          <p>RUGGED BY DESIGN.<br /><span>READY FOR THE REAL WORLD.</span></p>
        </div>
        <div className="partner-lockup-wrap">
          <span className="micro-label">ENERGY + MOBILITY PARTNERS</span>
          <img className="partner-lockup" src={`${ASSETS}/partner-lockup.webp`} width={1500} height={500} alt="Approved InfinityX Solutions and SDA partner lockup" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

const BIKES = [
  { name: 'SBX V1', tag: 'FOUNDATION', x: 7.3 },
  { name: 'SBX V2', tag: 'EVOLUTION', x: 21.9 },
  { name: 'SBX V3', tag: 'EXPANSION', x: 34.2 },
  { name: 'SBX V4', tag: 'REFINEMENT', x: 53.3 },
  { name: 'SBX V5', tag: 'MATURITY', x: 68 },
  { name: 'SBXG', tag: 'SHADOW BIKE', x: 86.9 },
]

function ElectricLineup() {
  const [active, setActive] = useState<number | null>(null)
  // Image is zoomed 1.07x from the horizontal centre; map bike positions accordingly.
  const pos = (x: number) => 50 + (x - 50) * 1.07
  const pick = (clientX: number, rect: DOMRect) => {
    const x = ((clientX - rect.left) / rect.width) * 100
    let best = 0
    BIKES.forEach((bike, index) => { if (Math.abs(pos(bike.x) - x) < Math.abs(pos(BIKES[best].x) - x)) best = index })
    return best
  }
  const bike = active === null ? null : BIKES[active]
  return (
    <div
      id="vehicle-lineup"
      className={`evolution-zoom__frame electric${active === null ? '' : ' is-live'}`}
      style={bike ? ({ '--bx': `${pos(bike.x)}%` } as React.CSSProperties) : undefined}
      onPointerMove={(event) => { handleParallax(event); setActive(pick(event.clientX, event.currentTarget.getBoundingClientRect())) }}
      onPointerLeave={() => setActive(null)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') setActive((current) => Math.min(5, (current ?? -1) + 1))
        if (event.key === 'ArrowLeft') setActive((current) => Math.max(0, (current ?? 6) - 1))
      }}
      tabIndex={0}
      role="group"
      aria-label="Silverback evolution lineup. Use arrow keys to move through the six bikes."
    >
      <img src={`${ASSETS}/evolution-lineup.webp`} alt="Silverback motorcycle evolution lineup, SBX V1 to SBX V5 and SBXG" loading="lazy" />
      <span className="electric-dim" aria-hidden="true" />
      <span className="electric-glow" aria-hidden="true" />
      <span className="electric-scan" aria-hidden="true" key={`scan-${active}`} />
      <svg className="electric-bolt" key={`bolt-${active}`} viewBox="0 0 60 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M30 0 L22 48 L36 62 L18 118 L34 130 L24 200" />
        <path className="electric-bolt__echo" d="M30 0 L38 40 L26 70 L40 110 L28 150 L34 200" />
      </svg>
      <span className="electric-rail" aria-hidden="true"><i /></span>
      {BIKES.map((item, index) => (
        <span key={item.name} className={`electric-node${active === index ? ' is-on' : ''}`} style={{ left: `${pos(item.x)}%` }} aria-hidden="true" />
      ))}
      <span className="electric-chip" aria-live="polite">{bike ? <><b>{bike.name}</b> · {bike.tag}</> : 'MOVE ACROSS THE LINEUP'}</span>
    </div>
  )
}

function CursorFx({ disabled }: { disabled: boolean }) {
  const dot = useRef<HTMLSpanElement>(null)
  const ring = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (disabled || !window.matchMedia('(pointer: fine)').matches) return
    document.documentElement.classList.add('has-cursor-fx')
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, frame = 0
    const move = (event: PointerEvent) => {
      x = event.clientX; y = event.clientY
      const target = event.target as HTMLElement
      ring.current?.classList.toggle('is-hover', !!target.closest('a, button, [role="group"]'))
      const magnet = target.closest<HTMLElement>('.nav-cta, .message-step, .qr-action, .hero-logo, .closing-footer button')
      document.querySelectorAll<HTMLElement>('.is-magnet').forEach((node) => { if (node !== magnet) { node.classList.remove('is-magnet'); node.style.translate = '' } })
      if (magnet) {
        const rect = magnet.getBoundingClientRect()
        magnet.classList.add('is-magnet')
        magnet.style.translate = `${(x - rect.left - rect.width / 2) * .25}px ${(y - rect.top - rect.height / 2) * .35}px`
      }
    }
    const down = () => ring.current?.classList.add('is-down')
    const up = () => ring.current?.classList.remove('is-down')
    const tick = () => {
      rx += (x - rx) * .18; ry += (y - ry) * .18
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`
      frame = requestAnimationFrame(tick)
    }
    addEventListener('pointermove', move)
    addEventListener('pointerdown', down)
    addEventListener('pointerup', up)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('pointermove', move)
      removeEventListener('pointerdown', down)
      removeEventListener('pointerup', up)
      document.documentElement.classList.remove('has-cursor-fx')
    }
  }, [disabled])
  if (disabled) return null
  return <><span className="cursor-ring" ref={ring} aria-hidden="true" /><span className="cursor-dot" ref={dot} aria-hidden="true" /></>
}

function Evolution() {
  return (
    <section className="evolution-section" id="evolution" aria-labelledby="evolution-title">
      <div className="evolution-heading">
        <div>
          <p className="eyebrow"><span /> THE MACHINE · SOFT LAUNCH</p>
          <h2 id="evolution-title">STILL IN<br /><em>THE SHADOWS.</em></h2>
        </div>
        <p className="evolution-deck">Only the outline for now.<br />The full reveal is coming.</p>
      </div>
      <figure className="evolution-figure evolution-zoom reveal-on-scroll">
        <ElectricLineup />
        <ImageDisclosure>AI-enhanced visual output. Final vehicle appearance, specification and configuration may vary by country requirements.</ImageDisclosure>
      </figure>
      <div className="variants">
        <div className="variants-stage" onPointerMove={handleParallax}>
          <img className="variants-shadow" src={`${ASSETS}/variants-cutout.webp`} alt="Three Silverback motorcycle variants shown only as silhouettes" loading="lazy" />
          <span className="variants-label">MORE VARIANTS · OUTLINES ONLY</span>
        </div>
        <ImageDisclosure>AI-enhanced visual output. Final vehicle appearance, specification and configuration may vary by country requirements.</ImageDisclosure>
      </div>
      <div className="evolution-index"><span>SBX / CLASSIFIED</span><i /><span>BUILT FOR THE WORK</span></div>
    </section>
  )
}

const b2bPath = [
  { n: '01', title: 'PRODUCT', text: 'Vehicles designed around real working conditions.' },
  { n: '02', title: 'APPLICATION', text: 'Use cases built around commercial movement.' },
  { n: '03', title: 'ENERGY', text: 'Battery exchange and station access as one system.' },
  { n: '04', title: 'FLEET / SERVICE', text: 'A connected view of vehicles, energy and support.' },
  { n: '05', title: 'PROOF', text: 'Deployment information, requirements and next steps.' },
]

function FleetSection() {
  return (
    <section className="fleet-section" id="fleet" aria-labelledby="fleet-title">
      <p className="eyebrow"><span /> FOR THE PEOPLE WHO KEEP CITIES MOVING</p>
      <div className="fleet-heading">
        <h2 id="fleet-title">BUILT AROUND<br /><em>THE WORK.</em></h2>
        <p>For e-commerce and quick-commerce businesses, delivery operators, fleet owners and strategic mobility partners.</p>
      </div>
      <div className="b2b-path">
        {b2bPath.map((item) => (
          <article className="b2b-card" key={item.n} id={item.title === 'PRODUCT' ? 'product' : item.title === 'APPLICATION' ? 'application' : item.title === 'ENERGY' ? 'energy' : item.title === 'PROOF' ? 'proof' : 'service'}>
            <span className="b2b-card__number">{item.n}</span>
            <i className="b2b-card__line" />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
      <p className="claim-note">Product specifications and market configurations are subject to confirmation for each deployment. No unverified range, uptime, savings or performance figures are presented here.</p>
    </section>
  )
}

function VisionFilm() {
  return <section className="vision-film" aria-labelledby="film-title">
    <div className="film-heading"><div><p className="eyebrow"><span /> INSIDE SILVERBACK</p><h2 id="film-title">SEE THE<br /><em>VISION.</em></h2></div></div>
    <div className="film-shell" id="film">
      <div className="film-bar"><span><i /> THE VISION · ORIGIN STORY</span><span>SILVERBACK MOBILITY</span></div>
      <div className="film-frame">
        <iframe className="film-embed" src="https://www.youtube.com/embed/kD334SGhTxo?rel=0&modestbranding=1&playsinline=1" title="Silverback Mobility — the vision, origin story" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        <span className="film-corner film-corner--tl" /><span className="film-corner film-corner--tr" /><span className="film-corner film-corner--bl" /><span className="film-corner film-corner--br" />
      </div>
      <div className="film-bar film-bar--bottom"><span>CHAPTER 01</span><span>CONQUER EVERY TERRAIN</span></div>
    </div>
  </section>
}

function Closing({ onReplay }: { onReplay: () => void }) {
  return (
    <footer className="closing-section" id="connect">
      <div className="closing-rule" aria-hidden="true"><i /><i /><span /></div>
      <div className="closing-title-lockup">
        <Wordmark />
        <p className="closing-edition">MOBILITY / ENERGY / FLEET</p>
      </div>
      <h2>CONQUER<br /><em>EVERY TERRAIN.</em></h2>
      <section className="closing-contact" aria-labelledby="closing-contact-title">
        <div>
          <h3 id="closing-contact-title" className="eyebrow">LET’S BUILD THE NEXT CHAPTER</h3>
          <p>Fleet conversations. Energy partnerships.<br />A direct line to Silverback.</p>
        </div>
        <div className="closing-contact-links">
          <a className="closing-email" href="mailto:info@silverbackev.com?subject=Silverback%20Mobility%20partnership%20enquiry">
            info@silverbackev.com <span aria-hidden="true">↗</span>
          </a>
          <p>Opens your email app.</p>
          <a href="https://www.silverbackev.com/" target="_blank" rel="noreferrer">
            Visit the corporate website <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
      <div className="closing-bottom">
        <div className="closing-partners">
          <span className="micro-label">IN COLLABORATION WITH</span>
          <img src={`${ASSETS}/partner-lockup.webp`} alt="InfinityX Solutions and SDA" loading="lazy" />
          <p>Connected energy. Purpose-built mobility.</p>
        </div>
        <a className="qr-action" href={LINKEDIN} target="_blank" rel="noreferrer">
          <span className="qr-frame"><img src={`${ASSETS}/linkedin-qr.png`} alt="" loading="lazy" /></span>
          <span className="qr-copy"><strong>SCAN TO KNOW MORE <b aria-hidden="true">↗</b></strong><small>Explore Silverback Mobility on LinkedIn</small></span>
        </a>
      </div>
      <div className="closing-legal">© 2026 Silverback Mobility. All rights reserved. Developed by Studio Elemento.</div>
      <div className="closing-footer"><span>SILVERBACK MOBILITY</span><span>BUILT FOR THE WORLD</span><button onClick={onReplay}>REPLAY INTRO ↑</button></div>
    </footer>
  )
}

export default function App() {
  const [introKey, setIntroKey] = useState(0)
  const [introDone, setIntroDone] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [activeMessage, setActiveMessage] = useState(0)
  const [messagesVisible, setMessagesVisible] = useState(false)
  const [isTouching, setIsTouching] = useState(false)
  const messagesRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (reducedMotion) {
      setIntroDone(true)
      return
    }
    setIntroDone(false)
    const timeout = window.setTimeout(() => setIntroDone(true), 2900)
    return () => window.clearTimeout(timeout)
  }, [introKey, reducedMotion])

  const setMessagesNode = useCallback((node: HTMLElement | null) => {
    messagesRef.current = node
  }, [])

  useEffect(() => {
    const node = messagesRef.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setMessagesVisible(entry.intersectionRatio >= 0.45), { threshold: 0.45 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!messagesVisible || isTouching) return
    const timeout = window.setTimeout(() => setActiveMessage((activeMessage + 1) % messages.length), 3000)
    return () => window.clearTimeout(timeout)
  }, [activeMessage, messagesVisible, isTouching])

  const skipIntro = useCallback(() => {
    setIntroDone(true)
  }, [])

  const replayIntro = useCallback(() => {
    setIntroDone(false)
    setActiveMessage(0)
    setIntroKey((current) => current + 1)
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }, [reducedMotion])

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('.reveal-on-scroll')
    if (reducedMotion || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0, rootMargin: "0px 0px 15% 0px" })
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [reducedMotion])

  return (
    <main className="silverback-app">
      <CursorFx disabled={reducedMotion} />
      <Hero introKey={introKey} introDone={introDone} onSkip={skipIntro} />
      <Redefining />
      <Header />
      <MessageSequence stageRef={setMessagesNode} activeMessage={activeMessage} setActiveMessage={setActiveMessage} isTouching={isTouching} setIsTouching={setIsTouching} />
      <StationReveal />
      <Evolution />
      <FleetSection />
      <VisionFilm />
      <Closing onReplay={replayIntro} />
    </main>
  )
}

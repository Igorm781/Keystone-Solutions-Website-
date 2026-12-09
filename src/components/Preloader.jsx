import { useEffect, useRef } from 'react'
import gsap from 'gsap'

function Preloader({ onRevealStart, onComplete }) {
  const overlayRef = useRef(null)
  const archGroupRef = useRef(null)
  const leftPillarRef = useRef(null)
  const rightPillarRef = useRef(null)
  const leftV3Ref = useRef(null)
  const rightV3Ref = useRef(null)
  const leftV2Ref = useRef(null)
  const rightV2Ref = useRef(null)
  const leftV1Ref = useRef(null)
  const rightV1Ref = useRef(null)
  const keystoneRef = useRef(null)
  const topBarRef = useRef(null)
  const wordmarkRef = useRef(null)

  const onRevealStartRef = useRef(onRevealStart)
  const onCompleteRef = useRef(onComplete)
  onRevealStartRef.current = onRevealStart
  onCompleteRef.current = onComplete

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      onRevealStartRef.current?.()
      onCompleteRef.current?.()
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = previousOverflow
          onCompleteRef.current?.()
        },
      })

      // Initial states for clean bottom-up arch assembly
      gsap.set([leftPillarRef.current, rightPillarRef.current], {
        y: 28,
        opacity: 0,
      })
      gsap.set(leftV3Ref.current, { x: -24, y: -8, opacity: 0 })
      gsap.set(rightV3Ref.current, { x: 24, y: -8, opacity: 0 })
      gsap.set(leftV2Ref.current, { x: -20, y: -16, opacity: 0 })
      gsap.set(rightV2Ref.current, { x: 20, y: -16, opacity: 0 })
      gsap.set(leftV1Ref.current, { x: -14, y: -20, opacity: 0 })
      gsap.set(rightV1Ref.current, { x: 14, y: -20, opacity: 0 })
      gsap.set([keystoneRef.current, topBarRef.current], {
        y: -52,
        opacity: 0,
      })
      gsap.set(wordmarkRef.current, { y: 10, opacity: 0 })
      gsap.set(archGroupRef.current, { transformOrigin: '250px 260px' })

      // 1. Foundation Pillars
      tl.to(
        [leftPillarRef.current, rightPillarRef.current],
        { y: 0, opacity: 1, duration: 0.34, ease: 'power3.out', stagger: 0.04 },
        0.12
      )

      // 2. Lower Voussoirs
      tl.to(
        [leftV3Ref.current, rightV3Ref.current],
        { x: 0, y: 0, opacity: 1, duration: 0.32, ease: 'power3.out', stagger: 0.04 },
        0.34
      )

      // 3. Middle Voussoirs
      tl.to(
        [leftV2Ref.current, rightV2Ref.current],
        { x: 0, y: 0, opacity: 1, duration: 0.32, ease: 'power3.out', stagger: 0.04 },
        0.54
      )

      // 4. Upper Voussoirs
      tl.to(
        [leftV1Ref.current, rightV1Ref.current],
        { x: 0, y: 0, opacity: 1, duration: 0.32, ease: 'power3.out', stagger: 0.04 },
        0.74
      )

      // 5. Final Top Keystone + Crown Bar drop in Signal Red (#E63B2E)
      tl.to(
        keystoneRef.current,
        { y: 0, opacity: 1, duration: 0.38, ease: 'power4.out' },
        1.1
      )
      tl.to(
        topBarRef.current,
        { y: 0, opacity: 1, duration: 0.32, ease: 'power3.out' },
        1.18
      )

      // Subtle structural settle when keystone locks the arch
      tl.to(
        archGroupRef.current,
        { y: 2, scale: 0.992, duration: 0.09, ease: 'power2.out' },
        1.28
      )
      tl.to(
        archGroupRef.current,
        { y: 0, scale: 1, duration: 0.22, ease: 'power2.out' },
        1.37
      )

      // 6. Modern KEYSTONE SOLUTION wordmark gently fades in underneath
      tl.to(
        wordmarkRef.current,
        { y: 0, opacity: 1, duration: 0.42, ease: 'power3.out' },
        1.24
      )

      // 7. Hold briefly on the clean completed logo, then reveal the Hero section
      tl.call(() => onRevealStartRef.current?.(), null, 2.0)
      tl.to(
        overlayRef.current,
        {
          yPercent: -100,
          duration: 0.78,
          ease: 'power4.inOut',
        },
        2.0
      )
    }, overlayRef)

    return () => {
      document.body.style.overflow = previousOverflow
      ctx.revert()
    }
  }, [])

  return (
    <div
      id="keystone-preloader"
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 min-h-[100dvh] z-[100] bg-white flex flex-col items-center justify-center select-none overflow-hidden touch-none"
    >
      <div className="flex flex-col items-center px-6">
        {/* 2026 Rounded Arch Symbol */}
        <div className="w-32 sm:w-44">
            <svg
              viewBox="35 50 430 395"
              className="w-full h-auto overflow-visible"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g ref={archGroupRef}>
                {/* 1. Foundation Pillars */}
                <path
                  ref={leftPillarRef}
                  d="M 54.90 345.80 A 7.50 7.50 0 0 1 62.40 338.30 L 111.60 338.30 A 7.50 7.50 0 0 1 119.10 345.80 L 119.10 422.10 A 7.50 7.50 0 0 1 111.60 429.60 L 62.40 429.60 A 7.50 7.50 0 0 1 54.90 422.10 Z"
                  fill="#111111"
                  style={{ opacity: 0 }}
                />
                <path
                  ref={rightPillarRef}
                  d="M 380.90 345.80 A 7.50 7.50 0 0 1 388.40 338.30 L 437.60 338.30 A 7.50 7.50 0 0 1 445.10 345.80 L 445.10 422.10 A 7.50 7.50 0 0 1 437.60 429.60 L 388.40 429.60 A 7.50 7.50 0 0 1 380.90 422.10 Z"
                  fill="#111111"
                  style={{ opacity: 0 }}
                />

                {/* 2. Lower Voussoirs */}
                <path
                  ref={leftV3Ref}
                  d="M 63.85 253.37 A 7.50 7.50 0 0 1 74.34 248.34 L 126.01 272.71 A 7.50 7.50 0 0 1 130.11 281.21 L 124.18 306.42 A 7.50 7.50 0 0 1 116.76 312.20 L 59.35 311.25 A 7.50 7.50 0 0 1 52.18 302.01 Z"
                  fill="#111111"
                  style={{ opacity: 0 }}
                />
                <path
                  ref={rightV3Ref}
                  d="M 425.66 248.34 A 7.50 7.50 0 0 1 436.15 253.37 L 447.82 302.01 A 7.50 7.50 0 0 1 440.65 311.25 L 383.24 312.20 A 7.50 7.50 0 0 1 375.82 306.42 L 369.89 281.21 A 7.50 7.50 0 0 1 373.99 272.71 Z"
                  fill="#111111"
                  style={{ opacity: 0 }}
                />

                {/* 3. Middle Voussoirs */}
                <path
                  ref={leftV2Ref}
                  d="M 113.22 179.83 A 7.50 7.50 0 0 1 124.83 179.96 L 159.77 223.61 A 7.50 7.50 0 0 1 159.67 233.11 L 142.70 253.44 A 7.50 7.50 0 0 1 133.59 255.35 L 83.18 230.14 A 7.50 7.50 0 0 1 80.78 218.62 Z"
                  fill="#111111"
                  style={{ opacity: 0 }}
                />
                <path
                  ref={rightV2Ref}
                  d="M 375.17 179.96 A 7.50 7.50 0 0 1 386.78 179.83 L 419.22 218.62 A 7.50 7.50 0 0 1 416.82 230.14 L 366.41 255.35 A 7.50 7.50 0 0 1 357.30 253.44 L 340.33 233.11 A 7.50 7.50 0 0 1 340.23 223.61 Z"
                  fill="#111111"
                  style={{ opacity: 0 }}
                />

                {/* 4. Upper Voussoirs */}
                <path
                  ref={leftV1Ref}
                  d="M 187.45 133.40 A 7.50 7.50 0 0 1 197.87 138.42 L 211.51 193.92 A 7.50 7.50 0 0 1 207.28 202.56 L 182.69 213.55 A 7.50 7.50 0 0 1 173.61 211.18 L 139.53 165.42 A 7.50 7.50 0 0 1 142.41 154.13 Z"
                  fill="#111111"
                  style={{ opacity: 0 }}
                />
                <path
                  ref={rightV1Ref}
                  d="M 302.13 138.42 A 7.50 7.50 0 0 1 312.55 133.40 L 357.59 154.13 A 7.50 7.50 0 0 1 360.47 165.42 L 326.39 211.18 A 7.50 7.50 0 0 1 317.31 213.55 L 292.72 202.56 A 7.50 7.50 0 0 1 288.49 193.92 Z"
                  fill="#111111"
                  style={{ opacity: 0 }}
                />

                {/* 5. Final Top Stone (Keystone + Crown Bar in website Signal Red #E63B2E) */}
                <path
                  ref={keystoneRef}
                  d="M 217.78 113.86 A 7.50 7.50 0 0 1 225.13 104.90 L 274.87 104.90 A 7.50 7.50 0 0 1 282.22 113.86 L 271.00 170.46 A 7.50 7.50 0 0 1 263.64 176.50 L 236.36 176.50 A 7.50 7.50 0 0 1 229.00 170.46 Z"
                  fill="#E63B2E"
                  style={{ opacity: 0 }}
                />
                <rect
                  ref={topBarRef}
                  x="206"
                  y="65"
                  width="88"
                  height="9"
                  rx="4.5"
                  fill="#E63B2E"
                  style={{ opacity: 0 }}
                />
              </g>
            </svg>
          </div>

          {/* Exact 2026 Modern Wordmark ("KEYSTONE — SOLUTION —") */}
          <img
            ref={wordmarkRef}
            src="/keystone_wordmark_2026.png"
            alt="Keystone Solution"
            style={{ opacity: 0 }}
            className="mt-5 sm:mt-6 w-52 sm:w-[17rem] md:w-72 h-auto object-contain"
          />
        </div>
      </div>
  )
}

export default Preloader

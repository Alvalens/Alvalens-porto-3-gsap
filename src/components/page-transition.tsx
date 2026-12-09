"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { gsap } from "gsap";

type GoOptions = { title?: string; kicker?: string; preload?: string };
type Go = (href: string, options?: GoOptions) => void;

const TransitionContext = createContext<Go>(() => {});
export const usePageTransition = () => useContext(TransitionContext);

const MIN_COVER_MS = 900; // long enough to read the title, short enough not to feel like waiting
const MAX_PRELOAD_MS = 2500;

const preloadImage = (src?: string) =>
  new Promise<void>((resolve) => {
    if (!src) return resolve();
    const image = new window.Image();
    image.onload = image.onerror = () => resolve();
    image.src = src;
    window.setTimeout(resolve, MAX_PRELOAD_MS);
  });

/**
 * Page-to-page curtain. `go()` wipes an ink panel up over the page with the destination's title,
 * navigates underneath it, waits for the destination's cover image, then lifts the panel away.
 * While the curtain is down <html> carries `is-covering`, which holds the new page's CSS intro
 * animations on their first frame so they play as the curtain lifts.
 */
export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const pending = useRef<{ from: string; ready: Promise<void> } | null>(null);

  const lift = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const q = gsap.utils.selector(root);
    gsap
      .timeline({
        onComplete: () => {
          gsap.set(root, { autoAlpha: 0 });
          pending.current = null;
        },
      })
      .to(q(".curtain-bar i"), { scaleX: 1, duration: 0.35, ease: "power2.out", overwrite: true })
      .to(q(".curtain-count"), { textContent: 100, snap: { textContent: 1 }, duration: 0.35, ease: "power2.out", overwrite: true }, "<")
      .to(q(".curtain-line > span"), { yPercent: -110, duration: 0.6, ease: "power3.in", stagger: 0.05 })
      .to(q(".curtain-foot"), { autoAlpha: 0, duration: 0.3 }, "<")
      .add(() => document.documentElement.classList.remove("is-covering"), ">-0.15")
      .to(q(".curtain-panel--ink"), { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "<")
      .to(q(".curtain-panel--lead"), { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "<0.1");
  }, []);

  const go = useCallback<Go>(
    (href, options = {}) => {
      const root = rootRef.current;
      if (!root || pending.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        router.push(href);
        return;
      }

      const q = gsap.utils.selector(root);
      q(".curtain-kicker")[0].textContent = options.kicker ?? "";
      q(".curtain-title")[0].textContent = options.title ?? "";

      const held = new Promise<void>((resolve) => window.setTimeout(resolve, MIN_COVER_MS + 750 /* + wipe-in */));
      pending.current = {
        from: pathname,
        ready: Promise.all([preloadImage(options.preload), held]).then(() => undefined),
      };

      gsap.set(root, { autoAlpha: 1 });
      gsap.set(q(".curtain-panel"), { yPercent: 100 });
      gsap.set(q(".curtain-line > span"), { yPercent: 110 });
      gsap.set(q(".curtain-foot"), { autoAlpha: 0 });
      gsap.set(q(".curtain-bar i"), { scaleX: 0 });
      gsap.set(q(".curtain-count"), { textContent: 0 });

      gsap
        .timeline()
        .to(q(".curtain-panel--lead"), { yPercent: 0, duration: 0.75, ease: "power4.inOut" })
        .to(q(".curtain-panel--ink"), { yPercent: 0, duration: 0.75, ease: "power4.inOut" }, 0.1)
        .add(() => {
          document.documentElement.classList.add("is-covering");
          router.push(href);
        })
        .to(q(".curtain-line > span"), { yPercent: 0, duration: 0.8, ease: "power4.out", stagger: 0.08 }, "-=0.25")
        .to(q(".curtain-foot"), { autoAlpha: 1, duration: 0.4 }, "<0.1")
        .to(q(".curtain-bar i"), { scaleX: 0.82, duration: 1.4, ease: "power1.out" }, "<")
        .to(q(".curtain-count"), { textContent: 82, snap: { textContent: 1 }, duration: 1.4, ease: "power1.out" }, "<");
    },
    [pathname, router],
  );

  // The route has changed underneath the curtain: wait for the cover image, then lift.
  useEffect(() => {
    const job = pending.current;
    if (!job || job.from === pathname) return;
    let cancelled = false;
    job.ready.then(() => {
      if (!cancelled) lift();
    });
    return () => {
      cancelled = true;
    };
  }, [pathname, lift]);

  return (
    <TransitionContext.Provider value={go}>
      {children}
      <div ref={rootRef} className="curtain" aria-hidden="true">
        <div className="curtain-panel curtain-panel--lead" />
        <div className="curtain-panel curtain-panel--ink" />
        <div className="curtain-body">
          <p className="curtain-line curtain-line--kicker"><span className="curtain-kicker" /></p>
          <p className="curtain-line curtain-line--title"><span className="curtain-title" /></p>
        </div>
        <div className="curtain-foot">
          <div className="curtain-bar"><i /></div>
          <span><span className="curtain-count">0</span>%</span>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

type TransitionLinkProps = Omit<React.ComponentProps<typeof Link>, "href"> & GoOptions & { href: string };

/** A normal link (crawlable, prefetched, middle-clickable) that plays the curtain on a plain click. */
export function TransitionLink({ href, title, kicker, preload, onClick, ...rest }: TransitionLinkProps) {
  const go = usePageTransition();
  return (
    <Link
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        go(href, { title, kicker, preload });
      }}
      {...rest}
    />
  );
}

import "../styles/globals.css";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Lenis from "lenis";
import Global3DBackground from "../components/Global3DBackground";

gsap.registerPlugin(ScrollTrigger);

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const [mode, setMode] = useState("cyber");

  // Load the last selected theme once, then persist changes across every route.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("portfolio-theme");
      if (saved && ["cyber", "dark", "light"].includes(saved)) setMode(saved);
    } catch (_) {}
  }, []);

  useEffect(() => {
    document.body.classList.remove("app", "cyber", "dark", "light");
    document.body.classList.add("app", mode);
    document.documentElement.dataset.theme = mode;
    try {
      window.localStorage.setItem("portfolio-theme", mode);
    } catch (_) {}
  }, [mode]);

  // One smooth-scroll controller for the whole site (home + /hackathons).
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({
      smoothWheel: !reduceMotion,
      syncTouch: false,
      duration: 1.05,
      wheelMultiplier: 0.9,
      anchors: true,
    });

    window.__lenis = lenis;
    const updateScrollTrigger = () => ScrollTrigger.update();
    lenis.on("scroll", updateScrollTrigger);

    const ticker = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const onRouteComplete = () => {
      lenis.scrollTo(0, { immediate: true });
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    router.events.on("routeChangeComplete", onRouteComplete);

    return () => {
      router.events.off("routeChangeComplete", onRouteComplete);
      gsap.ticker.remove(ticker);
      lenis.off("scroll", updateScrollTrigger);
      lenis.destroy();
      delete window.__lenis;
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, [router.events]);

  return (
    <div className={`app-shell theme-${mode}`}>
      <Head>
        <title>Anurag Karmakar | Portfolio</title>
        <meta
          name="description"
          content="Software engineer building enterprise systems, ServiceNow workspaces, full-stack products and AI workflows."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>
      <Global3DBackground />
      <div className="app-content">
        <Component {...pageProps} mode={mode} setMode={setMode} />
      </div>
    </div>
  );
}

"use client";
import React, { useRef, useEffect, useState, useLayoutEffect } from "react";

/**
 * CarbonSection Bileşeni
 * Tişörtün küresel yolculuğunu ve karbon ayak izini simüle eder.
 * Font: Kesin Montserrat (Sans-serif), Kerning: 0.
 * Başlık Puntoları diğer bölümlerle eşitlendi.
 */
export default function CarbonSection() {
  const container = useRef(null);
  const tshirt = useRef(null);
  const tshirtOutline = useRef(null);
  const networkGroup = useRef(null);
  const earthGrid = useRef(null);
  const dataWrapper = useRef(null);
  const citationRef = useRef(null);
  const smokeRef = useRef(null); 
  
  const [gsapReady, setGsapReady] = useState(false);

  // GSAP ve ScrollTrigger Scriptlerini Güvenli Yükleme
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (window.gsap && window.ScrollTrigger) {
        setGsapReady(true);
        return;
      }

      const loadScript = (src) => {
        return new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = src;
          script.async = true;
          script.onload = () => resolve();
          script.onerror = () => reject();
          document.body.appendChild(script);
        });
      };

      loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js")
        .then(() => loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"))
        .then(() => setGsapReady(true))
        .catch((err) => {
          console.error("GSAP Yüklenemedi:", err);
        });
    }
  }, []);

  // Animasyon Mantığı
  useLayoutEffect(() => {
    if (!gsapReady || !window.gsap) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Başlangıç değerleri
      gsap.set(tshirt.current, { autoAlpha: 0, scale: 1, filter: "blur(0px)" });
      gsap.set(tshirtOutline.current, { strokeDashoffset: 0, opacity: 1 });
      gsap.set(earthGrid.current, { autoAlpha: 0, scale: 0.75, rotation: 0 });
      gsap.set(".route-line", { strokeDashoffset: 200, autoAlpha: 0 });
      gsap.set(".node-dot", { autoAlpha: 0, scale: 0 });
      gsap.set(smokeRef.current, { autoAlpha: 0, scale: 0.8 });
      gsap.set(dataWrapper.current, { autoAlpha: 0, y: 40 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "+=3500", 
          scrub: 1.2,
          pin: true,
          invalidateOnRefresh: true,
        }
      });

      tl.to(tshirt.current, { autoAlpha: 1, duration: 1 })
        .to(tshirtOutline.current, { strokeDashoffset: 100, opacity: 0, duration: 2, ease: "power1.inOut" })
        .add("threadsOut", "-=0.5")
        .to(".route-line", { strokeDashoffset: 0, autoAlpha: 1, duration: 1.5, stagger: 0.05, ease: "power2.out" }, "threadsOut")
        .to(earthGrid.current, { autoAlpha: 0.15, scale: 1, rotation: 15, duration: 2, ease: "power1.out" }, "threadsOut")
        .to(tshirt.current, { scale: 0.5, autoAlpha: 0, filter: "blur(10px)", duration: 1 }, "threadsOut")
        .to(smokeRef.current, { autoAlpha: 0.95, scale: 1.5, duration: 5.5, ease: "none" }, "threadsOut")
        .to(".node-dot", { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: "back.out(2)" }, "threadsOut+=0.2")
        .add("textIn", "threadsOut+=0.8")
        .to(dataWrapper.current, { autoAlpha: 1, y: 0, duration: 1.5, ease: "power2.out" }, "textIn")
        .to(citationRef.current, { autoAlpha: 1, y: 0, duration: 1.5, ease: "power2.out" }, "textIn+=0.5")
        .to({}, { duration: 4 }); 

      setTimeout(() => ScrollTrigger.refresh(), 500);
    }, container);

    return () => ctx.revert();
  }, [gsapReady]);

  if (!gsapReady) {
    return (
      <section className="h-screen w-full flex items-center justify-center bg-[#013446]">
         <span className="text-[#abcce5] tracking-[0.3em] text-xs animate-pulse uppercase">System Loading...</span>
      </section>
    );
  }

  return (
    <section ref={container} className="montserrat-force h-screen w-full flex items-center justify-center relative bg-transparent overflow-hidden" style={{ zIndex: 40 }}>
      
      {/* Montserrat ve 0 Kerning'i zorlayan ezici CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&display=swap');
        .montserrat-force, .montserrat-force * {
          font-family: 'Montserrat', sans-serif !important;
          letter-spacing: 0px !important;
        }
      `}} />

      {/* 🌫️ Üst ve Alt Geçiş Gradyanları */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#013446] to-transparent pointer-events-none" style={{ zIndex: 100 }}></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#013446]/60 via-transparent to-transparent pointer-events-none" style={{ zIndex: 100 }}></div>

      {/* 🌍 ARKA PLAN IZGARASI */}
      <div ref={earthGrid} className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <svg viewBox="0 0 100 100" style={{ width: '150vh', height: '150vh', opacity: 0.5 }}>
          <circle cx="50" cy="50" r="48" fill="none" stroke="#8ea09b" strokeWidth="0.2" />
          <circle cx="50" cy="50" r="35" fill="none" stroke="#8ea09b" strokeWidth="0.2" />
          <circle cx="50" cy="50" r="20" fill="none" stroke="#8ea09b" strokeWidth="0.2" />
          <path d="M50,2 L50,98 M2,50 L98,50 M15,15 L85,85 M15,85 L85,15" stroke="#8ea09b" strokeWidth="0.2" fill="none" />
        </svg>
      </div>

      {/* 🌐 LOJİSTİK ROTALARI */}
      <div ref={networkGroup} className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
          <g stroke="#abcce5" strokeWidth="0.3" fill="none" strokeLinecap="round">
            <path className="route-line" strokeDasharray="200" strokeDashoffset="200" d="M50,50 Q20,10 5,40 T-10,90" />
            <path className="route-line" strokeDasharray="200" strokeDashoffset="200" d="M50,50 Q80,20 95,50 T110,10" />
            <path className="route-line" strokeDasharray="200" strokeDashoffset="200" d="M50,50 Q10,80 40,95 T90,110" />
            <path className="route-line" strokeDasharray="200" strokeDashoffset="200" d="M50,50 Q90,90 80,10 T10,-10" />
            <path className="route-line" strokeDasharray="200" strokeDashoffset="200" d="M50,50 Q30,40 10,20 T-20,-20" />
            
            <circle className="node-dot" cx="20" cy="25" r="0.5" fill="#f5f3ed" stroke="none" />
            <circle className="node-dot" cx="80" cy="35" r="0.5" fill="#f5f3ed" stroke="none" />
            <circle className="node-dot" cx="30" cy="85" r="0.5" fill="#f5f3ed" stroke="none" />
          </g>
        </svg>
      </div>

      {/* 💨 ZEHİRLİ KARBON DUMANI */}
      <div ref={smokeRef} className="absolute inset-0 z-[25] pointer-events-none flex items-center justify-center opacity-0 mix-blend-multiply">
        <div className="absolute w-[150vw] h-[150vh] blur-[60px]" style={{ background: "radial-gradient(circle at center, rgba(1, 52, 70, 0.95) 0%, rgba(10, 30, 40, 0.8) 40%, transparent 80%)" }}></div>
        <div className="absolute top-[-20%] left-[-20%] w-[120vw] h-[120vh] blur-[70px]" style={{ background: "radial-gradient(circle at center, rgba(5, 25, 35, 0.9) 0%, transparent 70%)" }}></div>
      </div>

      {/* 👕 TİŞÖRT ÇİZİMİ */}
      <div ref={tshirt} className="z-20 absolute flex flex-col items-center">
        <svg width="250" height="250" viewBox="0 0 24 24" fill="none">
          <path 
            ref={tshirtOutline}
            d="M20.66 6.98l-5.66-2.92A2 2 0 0 0 14.1 4h-4.2a2 2 0 0 0-.9.2L3.34 6.98A2 2 0 0 0 2 8.77v2.32c0 .9.6 1.68 1.48 1.9l2.52.63v6.38A2 2 0 0 0 8 22h8a2 2 0 0 0 2-2v-6.38l2.52-.63A2 2 0 0 0 22 11.1V8.77a2 2 0 0 0-1.34-1.79z" 
            stroke="rgba(255,255,255,0.8)" 
            strokeWidth="0.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            strokeDasharray="100"
            strokeDashoffset="0"
          />
        </svg>
      </div>

      {/* 📊 VERİ ALANI */}
      <div ref={dataWrapper} className="z-40 flex flex-col items-center justify-center pointer-events-none w-full px-4 md:px-12 absolute inset-0 text-center">
        <h3 className="uppercase text-[#a5b9c9] mb-1 font-bold" style={{ fontSize: 'clamp(10px, 2vw, 16px)' }}>The Invisible Weight</h3>
        
        {/* MERKEZİ VERİ: Punto "2,700 L" ve "%10" ile eşitlendi */}
        <h2 className="leading-none text-[#f5f3ed] font-bold" style={{ fontSize: '20vw', filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.8))" }}>
          2.1<span style={{ fontSize: '6vw', color: '#8ea09b', marginLeft: '8px' }}>kg CO<sub style={{ fontSize: '0.5em', bottom: '-0.2em' }}>2</sub></span>
        </h2>
        
        <div className="flex flex-col items-center mt-0 pt-2 w-full max-w-4xl">
          <p className="tracking-normal leading-relaxed px-2 font-normal" style={{ fontSize: 'clamp(11px, 1.6vw, 18px)', color: 'rgba(245, 243, 237, 0.85)', textShadow: "0 4px 8px rgba(0,0,0,0.9)" }}>
            A single t-shirt travels around <span style={{ color: '#abcce5', fontWeight: 600 }}>35,000 kilometers</span> from field to closet, emitting approximately 2.1 kg of CO₂e during its production phase alone.
          </p>
        </div>
      </div>

      {/* 📚 KAYNAKÇA */}
      <div 
        ref={citationRef} 
        className="absolute pointer-events-none text-right flex flex-col items-end"
        style={{ bottom: '8%', right: '5%', maxWidth: '260px', zIndex: 110, opacity: 0 }}
      >
        <p className="leading-tight font-semibold" style={{ fontSize: 'clamp(9px, 1.5vw, 12px)', color: 'rgba(245, 243, 237, 0.85)', textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>
          The fashion industry accounts for 10% of global carbon emissions through complex and inefficient supply chains.
        </p>
        <p className="italic mt-1 font-normal" style={{ fontSize: 'clamp(9px, 1.5vw, 12px)', color: '#8ea09b' }}>
          Carbon Trust. (2023).
        </p>
      </div>

    </section>
  );
}
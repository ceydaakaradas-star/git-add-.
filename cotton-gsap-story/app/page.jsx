"use client"; 
import React, { useRef, useState, useEffect, useLayoutEffect, useCallback } from "react";

// ==========================================
// YARDIMCI FONKSİYON: GSAP CDN YÜKLEYİCİ
// ==========================================
const loadScript = (src, checkGlobal) => {
  return new Promise((resolve) => {
    if (checkGlobal && checkGlobal()) {
      resolve();
      return;
    }
    let existingScript = document.querySelector(`script[src="${src}"]`);
    if (existingScript) {
      existingScript.addEventListener("load", resolve);
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = resolve;
    document.head.appendChild(script);
  });
};

// ==========================================
// 1. SOIL SECTION
// ==========================================
function SoilSection({ gsapLoaded }) {
  const container = useRef(null);
  const text1 = useRef(null);
  const dataWrapper = useRef(null);
  const particles = useRef([]);
  const soilBg = useRef(null);
  const seedRef = useRef(null); 
  const sprayRef = useRef(null); 
  const smokeRef = useRef(null); 

  useLayoutEffect(() => {
    if (!gsapLoaded || !window.gsap) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "+=850%", 
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        }
      });

      tl.to(soilBg.current, { y: "0%", autoAlpha: 1, duration: 2, ease: "power2.out" })
        .fromTo(seedRef.current, 
          { y: -600, opacity: 0, rotation: 120, scale: 0.5 }, 
          { y: 0, opacity: 1, rotation: -15, scale: 1, duration: 1.5, ease: "bounce.out" }, 
          "-=1.2"
        )
        .to({}, { duration: 0.8 })
        .to(seedRef.current, { y: 180, opacity: 0, duration: 1.5, ease: "power2.in" })
        .fromTo(text1.current, 
          { autoAlpha: 0, y: 30, filter: "blur(15px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.5, ease: "power3.out" }, 
          "<0.5"
        )
        .to({}, { duration: 2 }) 
        .to(text1.current, { autoAlpha: 0, y: 150, filter: "blur(10px)", duration: 2, ease: "power2.in" })
        .fromTo(dataWrapper.current, 
          { autoAlpha: 0, scale: 0.8 },
          { autoAlpha: 1, scale: 1, duration: 2, ease: "power2.out" }, 
          "-=0.5"
        )
        .fromTo("#turbulence", 
          { attr: { baseFrequency: "0.05 0.08", numOctaves: 5 } },
          { attr: { baseFrequency: "0 0", numOctaves: 1 }, duration: 2.5, ease: "power2.inOut" },
          "<"
        )
        .to({}, { duration: 2 }) 
        .add("explosion")
        .to(particles.current.filter(el => el !== null), {
          x: () => (Math.random() - 0.5) * 3500, 
          y: () => (Math.random() - 0.5) * 2500, 
          autoAlpha: 0,
          rotation: () => (Math.random() - 0.5) * 1440, 
          scale: () => Math.random() * 8, 
          duration: 3,
          stagger: { each: 0.05, from: "center" },
          ease: "power4.out"
        }, "explosion")
        .fromTo(sprayRef.current,
          { y: "-100vh", opacity: 0 },
          { y: "0vh", opacity: 1, duration: 1.5, ease: "power3.in" },
          "explosion"
        )
        .to(sprayRef.current, { opacity: 0, scaleX: 3, filter: "blur(40px)", duration: 1.5 }, "explosion+=1.5")
        .fromTo(smokeRef.current, 
          { opacity: 0, scale: 0.5, y: 100 },
          { opacity: 1, scale: 1.8, y: 0, duration: 3.5, ease: "power2.out" }, 
          "explosion+=1"
        )
        .fromTo(".side-caption", { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 1.5, ease: "power3.out" }, "explosion+=1.5")
        .fromTo(".citation-text", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.5, ease: "power2.out" }, "explosion+=1.5")
        .to({}, { duration: 3 });

      setTimeout(() => ScrollTrigger.refresh(), 500);
    }, container);

    return () => ctx.revert();
  }, [gsapLoaded]);

  return (
    <section ref={container} className="h-screen w-full flex items-center justify-center relative bg-transparent overflow-hidden z-[40]">
      <div className="absolute top-0 left-0 w-full h-32 md:h-48 bg-gradient-to-b from-[#013446] to-transparent z-[100] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 md:h-48 bg-gradient-to-t from-[#013446]/60 via-transparent to-transparent z-[100] pointer-events-none"></div>

      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <filter id="noise-distortion">
            <feTurbulence id="turbulence" type="fractalNoise" baseFrequency="0.05 0.08" numOctaves="5" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div ref={soilBg} className="absolute bottom-0 left-0 w-full h-[100vh] z-0" style={{ background: "linear-gradient(to top, #1e3032 0%, #18282b 35%, #0f1c1f 65%, transparent 100%)", transform: "translateY(100%)", opacity: 0 }}>
        <div className="absolute inset-0 opacity-40 mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,_rgba(0,52,70,0.6)_0%,_transparent_70%)]"></div>
      </div>

      <div ref={seedRef} className="absolute z-10 w-[20px] h-[28px] md:w-[30px] md:h-[42px] opacity-0 pointer-events-none" style={{ filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.8))" }}>
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full transform -rotate-12">
          <path d="M 35 10 C 60 5, 85 20, 95 45 C 100 65, 90 85, 70 95 C 45 105, 15 90, 5 65 C -5 40, 10 15, 35 10 Z" fill="#2a3a3b" />
          <path d="M 35 10 C 25 15, 18 25, 20 35 C 28 28, 35 25, 45 22 C 40 15, 38 12, 35 10 Z" fill="#f5f3ed" opacity="0.95" />
          <path d="M 15 70 Q 25 85 45 85 T 75 70" stroke="#1e3032" strokeWidth="2" fill="none" opacity="0.3" />
        </svg>
      </div>

      <h2 ref={text1} className="opacity-0 z-10 text-6xl md:text-8xl absolute text-center text-[#abcce5] font-bold" style={{ filter: "drop-shadow(0 10px 50px rgba(0,0,0,1))" }}>
        It begins in the soil.
      </h2>
      
      <div ref={sprayRef} className="absolute top-0 left-0 w-full h-[100vh] z-20 pointer-events-none flex justify-center gap-8 md:gap-20 opacity-0 overflow-visible">
        <div className="w-[15vw] h-[150vh] bg-gradient-to-b from-[#8ea09b]/70 via-[#1e5f6b]/40 to-transparent blur-[20px] origin-top"></div>
        <div className="w-[25vw] h-[150vh] bg-gradient-to-b from-[#abcce5]/60 via-[#1e5f6b]/50 to-transparent blur-[30px] origin-top"></div>
        <div className="w-[15vw] h-[150vh] bg-gradient-to-b from-[#8ea09b]/70 via-[#1e5f6b]/40 to-transparent blur-[20px] origin-top"></div>
      </div>

      <div ref={smokeRef} className="absolute inset-0 flex items-center justify-center opacity-0 scale-50 z-10 pointer-events-none">
        <div className="w-[150vw] h-[150vh] rounded-full" style={{ background: "radial-gradient(circle, rgba(142, 160, 155, 0.4) 0%, rgba(30, 95, 107, 0.2) 40%, transparent 70%)", filter: "blur(80px)" }}></div>
      </div>

      <div ref={dataWrapper} className="opacity-0 z-30 flex flex-col items-center justify-center absolute w-full pointer-events-none scale-95">
        <h3 className="text-2xl md:text-4xl mb-6 text-[#abcce5] uppercase font-bold">Cotton uses</h3>
        <div className="flex data-number text-[30vw] md:text-[16vw] lg:text-[14vw] text-[#f5f3ed] leading-none font-bold" style={{ filter: "url(#noise-distortion)", textShadow: "0 0 80px rgba(171,204,229,0.5)" }}>
          {['1', '0', '%'].map((char, i) => (
            <span key={i} ref={el => { if(el) particles.current[i] = el }} className="inline-block px-2">{char}</span>
          ))}
        </div>
        <h3 className="text-xl md:text-3xl mt-6 text-[#abcce5] uppercase font-bold">of the world's insecticides.</h3>
        <p className="side-caption opacity-0 absolute top-full mt-24 text-lg md:text-2xl text-center max-w-4xl text-[#f5f3ed] font-normal leading-relaxed transform translate-y-10 px-8" style={{ textShadow: "0 4px 8px rgba(0,0,0,0.9)" }}>
          99.7% of farmers report acute pesticide symptoms caused by intensive monoculture and aggressive chemical production.
        </p>
      </div>

      <div className="citation-text opacity-0 absolute bottom-[8%] right-[5%] z-[200] w-[240px] md:w-[350px] text-right flex flex-col gap-1 pointer-events-none">
        <p className="text-[10px] md:text-[12px] text-[#f5f3ed]/90 leading-tight font-bold" style={{ textShadow: "0 2px 15px rgba(0,0,0,1)" }}>
          According to the International Cotton Advisory Committee (ICAC), cotton accounts for approximately 10.24% of global insecticide use.
        </p>
        <p className="text-[10px] md:text-[12px] text-[#abcce5]/80 italic font-normal">
          ICAC Cotton Data Book 2021.
        </p>
      </div>
    </section>
  );
}

// ==========================================
// 2. WATER SECTION
// ==========================================
function WaterSection({ gsapLoaded }) {
  const container = useRef(null);
  const tshirt = useRef(null);
  const waterStream = useRef(null); 
  const tshirtWaterFill = useRef(null);
  const waterBg = useRef(null);
  const waveRef = useRef(null);
  const dataWrapper = useRef(null);
  const numberRef = useRef(null);
  const textRef = useRef(null);

  useLayoutEffect(() => {
    if (!gsapLoaded || !window.gsap) return;
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    let ctx = gsap.context(() => {
      gsap.to(waveRef.current, {
        xPercent: -50, 
        repeat: -1,
        duration: 3,
        ease: "linear"
      });

      gsap.set(tshirt.current, { opacity: 0 });
      gsap.set(waterStream.current, { scaleY: 0 }); 
      gsap.set(tshirtWaterFill.current, { attr: { y: 24 } });
      gsap.set(waterBg.current, { yPercent: -100, autoAlpha: 0.5 });
      gsap.set(dataWrapper.current, { autoAlpha: 1 });
      gsap.set(numberRef.current, { scale: 0.2, rotation: -15, autoAlpha: 0 });
      gsap.set(textRef.current, { y: 20, autoAlpha: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "+=600%", 
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        }
      });

      tl.to(tshirt.current, { opacity: 1, duration: 1 })
        .to(waterStream.current, { scaleY: 1, duration: 1.5, ease: "power2.in" })
        .add("fillStart") 
        .to(tshirtWaterFill.current, { attr: { y: 0 }, duration: 2, ease: "power1.out" }, "fillStart")
        .to(waterStream.current, { opacity: 0, duration: 0.5 }, "fillStart") 
        .add("waterfallStart", "-=0.5") 
        .to(waterBg.current, { yPercent: 0, autoAlpha: 1, duration: 4, ease: "power2.inOut" }, "waterfallStart")
        .to(tshirt.current, { opacity: 0, scale: 0.8, duration: 2 }, "waterfallStart")
        .add("textStart", "waterfallStart+=2") 
        .to(numberRef.current, { 
          scale: 1, 
          rotation: 0, 
          autoAlpha: 1, 
          duration: 2.5, 
          ease: "elastic.out(1, 0.4)" 
        }, "textStart")
        .to(textRef.current, { 
          y: 0, 
          autoAlpha: 1, 
          duration: 1.5, 
          ease: "power2.out" 
        }, "textStart+=0.4")
        .fromTo(".water-citation", 
          { autoAlpha: 0, y: 30 }, 
          { autoAlpha: 1, y: 0, duration: 1.5, ease: "power2.out" }, 
          "textStart+=1"
        )
        .to({}, { duration: 2 });

      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 500);
    }, container);

    return () => ctx.revert();
  }, [gsapLoaded]);

  return (
    <section ref={container} className="h-screen w-full flex items-center justify-center relative bg-transparent overflow-hidden z-[30]">
      <div className="absolute top-0 left-0 w-full h-32 md:h-48 bg-gradient-to-b from-[#013446] to-transparent z-[100] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 md:h-48 bg-gradient-to-t from-[#013446]/40 via-transparent to-transparent z-[100] pointer-events-none"></div>

      <div ref={waterBg} className="absolute top-0 left-0 w-full h-[120vh] z-0 flex flex-col">
        <div className="flex-grow w-full bg-gradient-to-b from-[#abcce5] via-[#1e5f6b] to-[#013446]"></div>
        <div className="w-full h-[100px] md:h-[150px] relative overflow-hidden -mt-1">
          <svg ref={waveRef} className="absolute top-0 left-0 w-[200vw] h-full text-[#013446]" viewBox="0 0 2000 100" preserveAspectRatio="none" fill="currentColor">
            <path d="M0 0 L0 50 C 125 100, 125 0, 250 50 C 375 100, 375 0, 500 50 C 625 100, 625 0, 750 50 C 875 100, 875 0, 1000 50 C 1125 100, 1125 0, 1250 50 C 1375 100, 1375 0, 1500 50 C 1625 100, 1625 0, 1750 50 C 1875 100, 1875 0, 2000 50 L 2000 0 Z" />
          </svg>
        </div>
      </div>

      <div ref={waterStream} className="absolute top-0 left-1/2 w-2 bg-[#c3d6e3] -translate-x-1/2 origin-top h-[35vh] z-10 drop-shadow-[0_0_8px_rgba(171,204,229,0.8)]" style={{ borderRadius: '0 0 10px 10px' }}></div>

      <div ref={tshirt} className="z-20 absolute flex flex-col items-center top-[25%]">
        <svg width="250" height="250" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <clipPath id="tshirt-mask">
              <path d="M20.66 6.98l-5.66-2.92A2 2 0 0 0 14.1 4h-4.2a2 2 0 0 0-.9.2L3.34 6.98A2 2 0 0 0 2 8.77v2.32c0 .9.6 1.68 1.48 1.9l2.52.63v6.38A2 2 0 0 0 8 22h8a2 2 0 0 0 2-2v-6.38l2.52-.63A2 2 0 0 0 22 11.1V8.77a2 2 0 0 0-1.34-1.79z"></path>
            </clipPath>
          </defs>
          <path d="M20.66 6.98l-5.66-2.92A2 2 0 0 0 14.1 4h-4.2a2 2 0 0 0-.9.2L3.34 6.98A2 2 0 0 0 2 8.77v2.32c0 .9.6 1.68 1.48 1.9l2.52.63v6.38A2 2 0 0 0 8 22h8a2 2 0 0 0 2-2v-6.38l2.52-.63A2 2 0 0 0 22 11.1V8.77a2 2 0 0 0-1.34-1.79z" stroke="rgba(255,255,255,0.8)" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round"></path>
          <rect ref={tshirtWaterFill} x="0" y="24" width="24" height="24" fill="#abcce5" clipPath="url(#tshirt-mask)" opacity="0.9" />
        </svg>
      </div>

      <div ref={dataWrapper} className="z-40 flex flex-col items-center justify-center pointer-events-none w-full px-4 md:px-20 absolute inset-0 text-center">
        <h2 
          ref={numberRef} 
          className="text-[20vw] md:text-[16vw] lg:text-[14vw] text-white leading-none mb-0 font-bold" 
          style={{ filter: "drop-shadow(0 20px 50px rgba(1,52,70,0.8))", lineHeight: "0.75" }}
        >
          2,700<span className="text-[6vw] md:text-[4vw] lg:text-[30vw] text-white ml-2 font-bold">L</span>
        </h2>
        
        <p 
          ref={textRef} 
          className="max-w-2xl text-center text-sm md:text-xl lg:text-2xl text-[#f5f3ed] px-4 font-normal mt-2 sm:mt-4"
          style={{ textShadow: "0 4px 8px rgba(0,0,0,0.9)" }}
        >
          A single t-shirt can consume around 2,700 liters of water—<br className="hidden md:block" />
          the same amount one person drinks in nearly 3 years.
        </p>
      </div>

      <div className="water-citation opacity-0 absolute bottom-[8%] right-[5%] z-[200] w-[240px] md:w-[350px] text-right flex flex-col gap-1 pointer-events-none">
        <p className="text-[10px] md:text-[12px] text-[#f5f3ed]/90 leading-tight font-bold" style={{ textShadow: "0 2px 15px rgba(0,0,0,1)" }}>
          A single t-shirt can consume around 2,700 liters of water.
        </p>
        <p className="text-[10px] md:text-[12px] text-[#abcce5]/80 italic font-normal">
          (Oxfam, 2024)
        </p>
      </div>
    </section>
  );
}

// ==========================================
// 3. CARBON SECTION
// ==========================================
function CarbonSection({ gsapLoaded }) {
  const container = useRef(null);
  const tshirt = useRef(null);
  const tshirtOutline = useRef(null);
  const networkGroup = useRef(null);
  const earthGrid = useRef(null);
  const dataWrapper = useRef(null);
  const citationRef = useRef(null);
  const smokeRef = useRef(null); 

  useLayoutEffect(() => {
    if (!gsapLoaded || !window.gsap) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    
    let ctx = gsap.context(() => {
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
  }, [gsapLoaded]);

  return (
    <section ref={container} className="h-screen w-full flex items-center justify-center relative bg-transparent overflow-hidden" style={{ zIndex: 40 }}>
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#013446] to-transparent pointer-events-none" style={{ zIndex: 100 }}></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#013446]/60 via-transparent to-transparent pointer-events-none" style={{ zIndex: 100 }}></div>

      <div ref={earthGrid} className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <svg viewBox="0 0 100 100" style={{ width: '150vh', height: '150vh', opacity: 0.5 }}>
          <circle cx="50" cy="50" r="48" fill="none" stroke="#8ea09b" strokeWidth="0.2" />
          <circle cx="50" cy="50" r="35" fill="none" stroke="#8ea09b" strokeWidth="0.2" />
          <circle cx="50" cy="50" r="20" fill="none" stroke="#8ea09b" strokeWidth="0.2" />
          <path d="M50,2 L50,98 M2,50 L98,50 M15,15 L85,85 M15,85 L85,15" stroke="#8ea09b" strokeWidth="0.2" fill="none" />
        </svg>
      </div>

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

      <div ref={smokeRef} className="absolute inset-0 z-[25] pointer-events-none flex items-center justify-center opacity-0 mix-blend-multiply">
        <div className="absolute w-[150vw] h-[150vh] blur-[60px]" style={{ background: "radial-gradient(circle at center, rgba(1, 52, 70, 0.95) 0%, rgba(10, 30, 40, 0.8) 40%, transparent 80%)" }}></div>
        <div className="absolute top-[-20%] left-[-20%] w-[120vw] h-[120vh] blur-[70px]" style={{ background: "radial-gradient(circle at center, rgba(5, 25, 35, 0.9) 0%, transparent 70%)" }}></div>
      </div>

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

      <div ref={dataWrapper} className="z-40 flex flex-col items-center justify-center pointer-events-none w-full px-4 md:px-12 absolute inset-0 text-center">
        <h3 className="uppercase text-[#a5b9c9] mb-1 font-bold" style={{ fontSize: 'clamp(10px, 2vw, 16px)' }}>The Invisible Weight</h3>
        
        <h2 className="leading-none text-[#f5f3ed] font-bold text-[20vw] md:text-[16vw] lg:text-[14vw]" style={{ filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.8))" }}>
          2.1<span className="text-[6vw] md:text-[4vw] lg:text-[3vw] text-[#8ea09b] ml-2">kg CO<sub style={{ fontSize: '0.5em', bottom: '-0.2em' }}>2</sub></span>
        </h2>
        
        <div className="flex flex-col items-center mt-0 pt-2 w-full max-w-4xl">
          <p className="tracking-normal leading-relaxed px-2 font-normal" style={{ fontSize: 'clamp(11px, 1.6vw, 18px)', color: 'rgba(245, 243, 237, 0.85)', textShadow: "0 4px 8px rgba(0,0,0,0.9)" }}>
            A single t-shirt travels around <span style={{ color: '#abcce5', fontWeight: 600 }}>35,000 kilometers</span> from field to closet emitting ten times its own weight in carbon.
          </p>
        </div>
      </div>

      <div 
        ref={citationRef} 
        className="absolute pointer-events-none text-right flex flex-col items-end"
        style={{ bottom: '8%', right: '5%', maxWidth: '260px', zIndex: 110, opacity: 0 }}
      >
        <p className="leading-tight font-bold" style={{ fontSize: 'clamp(9px, 1.5vw, 12px)', color: 'rgba(245, 243, 237, 0.85)', textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>
          The fashion industry accounts for 10% of global carbon emissions through complex and inefficient supply chains.
        </p>
        <p className="italic mt-2 font-normal" style={{ fontSize: 'clamp(9px, 1.5vw, 12px)', color: '#8ea09b' }}>
          Carbon Trust. (2023).
        </p>
      </div>

    </section>
  );
}

// ==========================================
// 4. WASTE SECTION (Güncellendi ve onarıldı)
// ==========================================
function WasteSection({ gsapLoaded }) {
  const container = useRef(null);
  const number = useRef(null);
  const percent = useRef(null);
  const instructionText = useRef(null);
  const midText = useRef(null); 
  const overlay = useRef(null);
  const finalText = useRef(null);
  const wrappers = useRef([]);
  const initializedIds = useRef(new Set()); 

  const generateWasteItem = (i) => ({
    id: `drag-${i}-${Math.random().toString(36).substr(2, 9)}`, 
    left: Math.floor(Math.random() * 90), 
    top: Math.floor(Math.random() * 90),  
    scale: 1.5 + Math.random() * 2,       
    rotation: Math.floor(Math.random() * 360),
    color: [
      '#93a8c6', '#a5b4fc', '#93c5fd', '#8c9bb4', '#b0c4de', 
      '#9ca3af', '#d6d3d1'                                   
    ][Math.floor(Math.random() * 7)],
    isTshirt: Math.random() > 0.4 
  });

  const [wasteData, setWasteData] = useState(() => {
    return Array.from({ length: 60 }).map((_, i) => generateWasteItem(i));
  });

  useLayoutEffect(() => {
    if (!gsapLoaded || !window.gsap) return;
    
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    let ctx = gsap.context(() => {
      gsap.set([number.current, percent.current, instructionText.current, midText.current, overlay.current, finalText.current], { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "+=1500%", 
          scrub: 1.2,
          pin: true,
        }
      });

      tl.add("start")
        .to(number.current, { opacity: 1, scale: 1.1, duration: 1.5, ease: "power3.out" }, "start")
        .fromTo(".drag-wrapper", {
          x: () => gsap.utils.random(-window.innerWidth, window.innerWidth),
          y: () => -window.innerHeight - gsap.utils.random(200, 1500),
          opacity: 0
        }, {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 4,
          stagger: { each: 0.03, from: "random" },
          ease: "power3.out"
        }, "start")
        .to(number.current, { opacity: 0, y: -40, duration: 1 }, "start+=3");

      tl.add("wasteReveal")
        .fromTo(percent.current, 
          { opacity: 0, scale: 0.5 }, 
          { opacity: 1, scale: 1.2, duration: 1.5, ease: "back.out(1.5)" }, 
          "wasteReveal"
        )
        .to(percent.current, { opacity: 0, y: -40, duration: 1, delay: 1.5 });

      tl.add("interaction")
        .fromTo(instructionText.current, 
          { opacity: 0 }, 
          { opacity: 0.8, duration: 1 }, 
          "interaction"
        )
        .to({}, { duration: 6 }); 

      tl.add("blackout")
        .to(instructionText.current, { opacity: 0, duration: 0.5 }, "blackout")
        .fromTo(midText.current, 
          { opacity: 0, scale: 0.8 }, 
          { opacity: 1, scale: 1, duration: 1.5, ease: "power2.out" }, 
          "blackout+=1.5"
        )
        .to({}, { duration: 3 }) 
        .to(midText.current, { opacity: 0, scale: 1.1, duration: 1 });

      tl.add("final")
        .to(overlay.current, { opacity: 1, duration: 2 }, "final")
        .fromTo(finalText.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.5, ease: "power3.out" }, "final+=0.5")
        .to({}, { duration: 2 });

    }, container); 

    return () => ctx.revert();
  }, [gsapLoaded]);

  useEffect(() => {
    if (!gsapLoaded || !window.gsap || !window.Draggable) return;
    const gsap = window.gsap;
    const Draggable = window.Draggable;

    let lastSpawnTime = 0;

    gsap.utils.toArray(".drag-handle").forEach((el) => {
      const id = el.getAttribute("data-id");
      if (initializedIds.current.has(id)) return;

      gsap.set(el, {
        scale: parseFloat(el.dataset.scale),
        rotation: parseFloat(el.dataset.rotation)
      });

      Draggable.create(el, {
        type: "x,y",
        edgeResistance: 0.6,
        onPress: function() { 
          gsap.set(this.target.parentNode, { zIndex: 1000 }); 
        },
        onDrag: function() {
          const now = Date.now();
          if (now - lastSpawnTime > 150) { 
            setWasteData(prev => {
              if (prev.length > 150) return [...prev.slice(1), generateWasteItem(prev.length)];
              return [...prev, generateWasteItem(prev.length)];
            });
            lastSpawnTime = now;
          }
        },
        onRelease: function() {
          gsap.set(this.target.parentNode, { zIndex: 10 }); 
        }
      });

      initializedIds.current.add(id);

      if (initializedIds.current.size > 60) {
        gsap.fromTo(el.parentNode, 
          { y: -window.innerHeight, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.5, ease: "bounce.out" }
        );
      }
    });

  }, [wasteData, gsapLoaded]);

  return (
    <section ref={container} className="h-[100dvh] w-full bg-[#0c0c0c] relative overflow-hidden flex items-center justify-center z-[60]">
      
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#0c0c0c] to-transparent z-[100] pointer-events-none"></div>

      <h1 ref={number} className="absolute font-bold text-[20vw] md:text-[16vw] lg:text-[14vw] text-white z-50 text-center leading-tight drop-shadow-2xl pointer-events-none opacity-0">
        15M <br/> <span className="opacity-70 text-[6vw] md:text-[4vw] lg:text-[3vw] italic font-normal">Clothes.</span>
      </h1>

      <h2 ref={percent} className="absolute font-bold text-[20vw] md:text-[16vw] lg:text-[14vw] text-white z-50 text-center leading-tight pointer-events-none opacity-0">
        40% <br/> <span className="text-white/80 text-[6vw] md:text-[4vw] lg:text-[3vw] font-bold">Pure Waste.</span>
      </h2>

      {/* uppercase eklendi, w-full text-center ayarlandı, padding (px, py) artırılarak arka plan iyice büyütüldü */}
      <div ref={instructionText} className="absolute top-[12%] w-full flex justify-center z-50 pointer-events-none opacity-0 drop-shadow-[0_0_10px_rgba(0,0,0,1)]">
         <div className="inline-block border-2 border-[#1e5f6b]/50 bg-[#013446]/60 backdrop-blur-md px-12 py-6 md:px-20 md:py-8 rounded-full">
            <p className="text-[#abcce5] font-bold tracking-[0.2em] uppercase text-xl md:text-3xl lg:text-4xl">
              DRAG TO MOVE THE WASTE
            </p>
         </div>
      </div>

      <div ref={midText} className="absolute z-[70] text-center px-4 w-full pointer-events-none opacity-0">
        <h3 className="font-bold text-white text-[9vw] md:text-[6vw] leading-tight drop-shadow-2xl">
          Can't get rid of it, <br/> <span className="text-gray-400 italic font-normal">can you?</span>
        </h3>
      </div>

      <div className="absolute inset-0 w-full h-full z-40 pointer-events-none">
        {wasteData.map((item, i) => (
          <div 
            key={item.id} 
            ref={(el) => (wrappers.current[i] = el)} 
            className="drag-wrapper absolute flex items-center justify-center pointer-events-none opacity-0" 
            style={{ 
              left: `${item.left}vw`, 
              top: `${item.top}vh`, 
              width: '120px', 
              height: '120px'
            }}
          >
            <div 
              className="drag-handle w-full h-full cursor-grab active:cursor-grabbing pointer-events-auto touch-none group"
              data-id={item.id}
              data-scale={item.scale}
              data-rotation={item.rotation}
              style={{ color: item.color }}
            >
              <div className="w-full h-full transition-transform duration-200 group-hover:scale-110 drop-shadow-2xl flex items-center justify-center pointer-events-none">
                {item.isTshirt ? (
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[90%] h-[90%]">
                    <path d="M20.66 6.98l-5.66-2.92A2 2 0 0 0 14.1 4h-4.2a2 2 0 0 0-.9.2L3.34 6.98A2 2 0 0 0 2 8.77v2.32c0 .9.6 1.68 1.48 1.9l2.52.63v6.38A2 2 0 0 0 8 22h8a2 2 0 0 0 2-2v-6.38l2.52-.63A2 2 0 0 0 22 11.1V8.77a2 2 0 0 0-1.34-1.79z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 100 100" fill="currentColor" className="w-[90%] h-[90%]">
                    <path d={`M20,10 Q${30 + (i%20)},${5 + (i%10)} 50,20 T90,20 Q${95 - (i%15)},${50 + (i%20)} 80,80 T40,90 Q${10 + (i%10)},${80 - (i%20)} 10,50 Z`} />
                  </svg>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div ref={overlay} className="absolute inset-0 w-full h-full bg-[#0c0c0c] z-[80] pointer-events-none opacity-0"></div>
      
      <div ref={finalText} className="absolute z-[90] text-center px-6 pointer-events-none opacity-0 flex flex-col items-center">
        <h3 className="font-bold text-white text-[15vw] md:text-[10vw] leading-[0.8]" style={{ textShadow: "0px 0px 30px rgba(0,0,0,0.8)" }}>
          There is no <br/> 'way'.
        </h3>
        <p className="mt-12 text-gray-400 text-xs md:text-lg uppercase font-medium tracking-[0.5em] max-w-2xl">
          Every discarded garment leaves a <span className="text-white border-b border-white">permanent mark</span> on our planet.
        </p>
      </div>

    </section>
  );
}

// ==========================================
// ANA BİLEŞEN: TÜM UYGULAMA (App.jsx)
// ==========================================
export default function App() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const introFactRef = useRef(null); 
  const scrollTextRef = useRef(null);
  const networkRef = useRef(null); 
  const bgGlowRef = useRef(null);

  const [gsapLoaded, setGsapLoaded] = useState(false);

  useEffect(() => {
    const initGSAP = async () => {
      await loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js", () => window.gsap);
      await loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js", () => window.ScrollTrigger);
      await loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/Draggable.min.js", () => window.Draggable);
      if (window.gsap && window.ScrollTrigger && window.Draggable) {
        window.gsap.registerPlugin(window.ScrollTrigger, window.Draggable);
        setGsapLoaded(true);
      }
    };
    initGSAP();
  }, []);

  useLayoutEffect(() => {
    if (!gsapLoaded || !window.gsap || !titleRef.current) return;
    const gsap = window.gsap;

    gsap.to(bgGlowRef.current, {
      scale: 1.2,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(networkRef.current, {
      rotation: 360,
      duration: 150,
      repeat: -1,
      ease: "none"
    });

    gsap.to(".network-circle", {
      scale: 1.05,
      opacity: 0.6,
      strokeWidth: "+=0.2",
      duration: 3,
      stagger: {
        each: 0.4,
        repeat: -1,
        yoyo: true
      },
      ease: "sine.inOut"
    });

    const tl = gsap.timeline({ delay: 0.5 });

    tl.fromTo(titleRef.current, 
      { opacity: 0, scale: 1.1, filter: "blur(15px)", y: 20 },
      { opacity: 1, scale: 1, filter: "blur(0px)", y: 0, duration: 2.5, ease: "power3.out", immediateRender: false }
    )
    .fromTo(subtitleRef.current, 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out", immediateRender: false }, 
      "-=1.8"
    )
    .fromTo(introFactRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out", immediateRender: false },
      "-=1.2"
    )
    .fromTo(scrollTextRef.current, 
      { opacity: 0 },
      { 
        opacity: 0.8, 
        duration: 1,
        immediateRender: false,
        onComplete: () => {
          gsap.to(scrollTextRef.current, {
            y: 10,
            repeat: -1, 
            yoyo: true, 
            duration: 1.5,
            ease: "sine.inOut"
          });
        }
      },
      "-=0.5"
    );

  }, [gsapLoaded]);

  if (!gsapLoaded) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#013446] text-[#abcce5] font-['Montserrat'] tracking-[0px]">
        <style dangerouslySetInnerHTML={{__html: `@import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');`}} />
        <span className="text-sm animate-pulse uppercase">System Loading...</span>
      </div>
    );
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');
        .montserrat-force, .montserrat-force * {
          font-family: 'Montserrat', sans-serif !important;
          letter-spacing: 0px !important;
        }
      `}} />
      
      <main className="montserrat-force bg-[#013446] min-h-screen text-[#f5f3ed] w-full selection:bg-[#1e5f6b] selection:text-[#f5f3ed]">
        
        <section ref={heroRef} className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-[#013446]">
          
          <div ref={bgGlowRef} className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(171,204,229,0.15)_0%,_transparent_65%)]"></div>
              <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#1e5f6b]/30 blur-[120px] rounded-full"></div>
              <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#8ea09b]/20 blur-[100px] rounded-full"></div>
          </div>

          <div 
            ref={networkRef}
            className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none opacity-60"
          >
            <svg width="100%" height="100%" viewBox="0 0 1000 1000" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[150vh] h-[150vh]">
              <circle className="network-circle" cx="500" cy="500" r="150" stroke="#abcce5" strokeWidth="0.8" strokeDasharray="4 12" opacity="0.4" />
              <circle className="network-circle" cx="500" cy="500" r="250" stroke="#a5b9c9" strokeWidth="0.6" strokeDasharray="15 25" opacity="0.3" />
              <circle className="network-circle" cx="500" cy="500" r="350" stroke="#8ea09b" strokeWidth="0.4" />
              <circle className="network-circle" cx="500" cy="500" r="450" stroke="#1e5f6b" strokeWidth="0.2" />
              
              <g opacity="0.6">
                {[...Array(16)].map((_, i) => (
                  <line 
                    key={i}
                    x1="500" y1="500" 
                    x2={500 + 480 * Math.cos((i * 22.5 * Math.PI) / 180)} 
                    y2={500 + 480 * Math.sin((i * 22.5 * Math.PI) / 180)} 
                    stroke="#c3d6e3" 
                    strokeWidth="0.3" 
                    opacity="0.3"
                  />
                ))}
              </g>
              
              {[...Array(12)].map((_, i) => (
                <g key={i} className="animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}>
                  <circle 
                      cx={500 + 350 * Math.cos((i * 30 * Math.PI) / 180)} 
                      cy={500 + 350 * Math.sin((i * 30 * Math.PI) / 180)} 
                      r="3.5" 
                      fill="#abcce5"
                      opacity="0.4"
                  />
                  <circle 
                      cx={500 + 350 * Math.cos((i * 30 * Math.PI) / 180)} 
                      cy={500 + 350 * Math.sin((i * 30 * Math.PI) / 180)} 
                      r="1.5" 
                      fill="#f5f3ed"
                  />
                </g>
              ))}
            </svg>
          </div>

          <div className="z-20 flex flex-col items-center px-4 text-center">
            <h1 
              ref={titleRef} 
              className="text-5xl md:text-[8vw] mb-4 leading-tight text-[#f5f3ed] drop-shadow-[0_0_60px_rgba(171,204,229,0.3)] font-bold" 
              style={{ opacity: 0 }} 
            >
              The Cost of a <br /> 
              <span className="text-[#c3d6e3] italic font-normal">White Tee</span>
            </h1>
            
            <p ref={subtitleRef} className="text-[#8ea09b] drop-shadow-[0_0_15px_rgba(142,160,155,0.4)] uppercase text-[10px] md:text-sm mt-8 font-bold opacity-0">
              A Systemic Design Project
            </p>

            <p ref={scrollTextRef} className="mt-12 text-[#a5b9c9] uppercase text-[9px] md:text-xs z-20 font-medium opacity-0">
              Scroll Down ↓
            </p>
          </div>
        </section>

        <div className="relative z-30">
          <SoilSection gsapLoaded={gsapLoaded} />
          <WaterSection gsapLoaded={gsapLoaded} />
          <CarbonSection gsapLoaded={gsapLoaded} />
          <WasteSection gsapLoaded={gsapLoaded} />
        </div>
        
        <div className="h-[20vh] bg-[#013446]"></div>
        
      </main>
    </>
  );
}
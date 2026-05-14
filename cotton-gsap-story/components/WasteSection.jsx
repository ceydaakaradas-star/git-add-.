"use client";

import React, { useRef, useEffect, useState, useLayoutEffect, useCallback } from "react";

export default function App() {
  const container = useRef(null);
  const numberRef = useRef(null);
  const percentRef = useRef(null);
  const instructionText = useRef(null);
  const midText = useRef(null);
  const overlay = useRef(null);
  const finalText = useRef(null);
  const wasteContainerRef = useRef(null);
  
  const [gsapLoaded, setGsapLoaded] = useState(false);
  const [wasteData, setWasteData] = useState([]);
  const initializedIds = useRef(new Set());

  // Kıyafet oluşturucu fonksiyon
  const generateWasteItem = useCallback((idIndex) => {
    const colors = [
      '#d97777', '#e5989b', '#fca5a5', '#d48c8c', '#c97a7e',
      '#93a8c6', '#a5b4fc', '#93c5fd', '#8c9bb4', '#b0c4de',
      '#9ca3af', '#d6d3d1'
    ];
    return {
      id: `waste-${idIndex}-${Math.random().toString(36).substr(2, 9)}`,
      left: Math.floor(Math.random() * 85) + 5,
      top: Math.floor(Math.random() * 80) + 10,
      scale: 1.2 + Math.random() * 1.8,
      rotation: Math.floor(Math.random() * 360),
      color: colors[Math.floor(Math.random() * colors.length)],
      isTshirt: Math.random() > 0.4
    };
  }, []);

  // İlk yükleme
  useEffect(() => {
    const initialData = Array.from({ length: 40 }).map((_, i) => generateWasteItem(i));
    setWasteData(initialData);
  }, [generateWasteItem]);

  // GSAP Yükleme
  useEffect(() => {
    const loadScripts = async () => {
      const scripts = [
        "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js",
        "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js",
        "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/Draggable.min.js"
      ];

      for (const src of scripts) {
        if (!document.querySelector(`script[src="${src}"]`)) {
          await new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = src;
            script.async = true;
            script.onload = resolve;
            document.head.appendChild(script);
          });
        }
      }
      setGsapLoaded(true);
    };

    loadScripts();
  }, []);

  // Ana Animasyon Timeline
  useLayoutEffect(() => {
    if (!gsapLoaded || !window.gsap || wasteData.length === 0) return;
    
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    let ctx = gsap.context(() => {
      gsap.set([numberRef.current, percentRef.current, instructionText.current, midText.current, overlay.current, finalText.current], { opacity: 0 });
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "+=1200%", 
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        }
      });

      tl.add("start")
        .to(numberRef.current, { opacity: 1, scale: 1.1, duration: 2 }, "start")
        .fromTo(".drag-wrapper", {
          y: () => -window.innerHeight - 500,
          opacity: 0,
          rotation: () => Math.random() * 360
        }, {
          y: 0,
          opacity: 1,
          duration: 4,
          stagger: { each: 0.05, from: "random" },
          ease: "power2.out"
        }, "start")
        .to(numberRef.current, { opacity: 0, y: -100, duration: 1.5 }, "start+=4");

      tl.add("percent")
        .to(percentRef.current, { opacity: 1, scale: 1, duration: 2, ease: "back.out(1.7)" }, "percent")
        .to(percentRef.current, { opacity: 0, scale: 1.5, duration: 1.5, delay: 2 });

      tl.add("interaction")
        .to(instructionText.current, { opacity: 1, duration: 1.5 }, "interaction")
        .to({}, { duration: 8 }) // Kullanıcıya sürükleme zamanı tanı
        .to(instructionText.current, { opacity: 0, duration: 1 });

      tl.add("mid")
        .to(midText.current, { opacity: 1, duration: 2 }, "mid")
        .to(midText.current, { opacity: 0, delay: 3, duration: 1.5 });

      tl.add("final")
        .to(overlay.current, { opacity: 1, duration: 2.5 }, "final")
        .to(finalText.current, { opacity: 1, y: 0, duration: 2 }, "final+=1");

    }, container); 

    return () => ctx.revert();
  }, [gsapLoaded, wasteData.length === 0]);

  // Draggable Yönetimi
  useEffect(() => {
    if (!gsapLoaded || !window.gsap || !window.Draggable) return;
    const gsap = window.gsap;
    const Draggable = window.Draggable;

    const items = document.querySelectorAll('.drag-handle');
    
    items.forEach(el => {
      const id = el.getAttribute('data-id');
      if (initializedIds.current.has(id)) return;

      // İlk görsel ayarları
      gsap.set(el, {
        scale: el.getAttribute('data-scale'),
        rotation: el.getAttribute('data-rotation')
      });

      // THROTTLE (Kısıtlama) için bir zaman damgası
      let lastSpawnTime = 0;

      Draggable.create(el, {
        type: "x,y",
        edgeResistance: 0.5,
        onPress: function() {
          gsap.set(this.target.closest('.drag-wrapper'), { zIndex: 100 });
        },
        // SÜREKLİ KIYAFET YAĞMASI İÇİN ONDRAG KULLANILDI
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
          gsap.set(this.target.closest('.drag-wrapper'), { zIndex: 10 });
        }
      });

      initializedIds.current.add(id);

      if (initializedIds.current.size > 40) {
        gsap.fromTo(el.closest('.drag-wrapper'), 
          { y: -window.innerHeight, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.5, ease: "bounce.out" }
        );
      }
    });
  }, [wasteData, gsapLoaded, generateWasteItem]);

  if (!gsapLoaded) {
    return (
      <div className="h-screen w-full bg-[#0c0c0c] flex items-center justify-center text-white font-mono uppercase tracking-[0.3em]">
        Loading Chaos...
      </div>
    );
  }

  const textShadow = "0px 0px 30px rgba(0,0,0,0.8), 0px 10px 60px rgba(0,0,0,1)";

  return (
    <section ref={container} className="relative w-full h-screen bg-[#0c0c0c] overflow-hidden flex items-center justify-center select-none">
      
      {/* Vignet / Gradient */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#0c0c0c] z-50 pointer-events-none"></div>

      {/* 15M YAZISI */}
      <div ref={numberRef} className="absolute z-[60] text-center pointer-events-none opacity-0">
        <h1 className="font-black text-white leading-[0.8]" style={{ fontSize: "clamp(60px, 18vw, 300px)", textShadow }}>
          15,000,000 <br/>
          <span className="text-gray-500 font-light italic tracking-tighter" style={{ fontSize: "0.4em" }}>Clothes.</span>
        </h1>
      </div>

      {/* %40 Pure Waste */}
      <div ref={percentRef} className="absolute z-[60] text-center pointer-events-none opacity-0">
        <h2 className="font-black text-[#ef4444] leading-[0.9]" style={{ fontSize: "clamp(60px, 20vw, 350px)", textShadow }}>
          40% <br/>
          <span className="text-white tracking-widest" style={{ fontSize: "0.3em" }}>Pure Waste.</span>
        </h2>
      </div>

      {/* YAZI BOYUTU BÜYÜTÜLDÜ (text-2xl md:text-5xl lg:text-6xl) */}
      <div ref={instructionText} className="absolute z-[60] w-full text-center pointer-events-none opacity-0 px-4">
        <div className="inline-block border-2 border-blue-400/30 bg-blue-900/10 backdrop-blur-md px-8 py-4 rounded-full">
           <p className="text-blue-300 font-bold tracking-[0.4em] uppercase text-2xl md:text-5xl lg:text-6xl">
             Drag to move the waste
           </p>
        </div>
      </div>

      {/* Mid Text */}
      <div ref={midText} className="absolute z-[70] text-center px-4 w-full pointer-events-none opacity-0">
        <h3 className="font-bold text-white text-[8vw] md:text-[5vw] leading-tight" style={{ textShadow }}>
          Can't get rid of it, <br/> <span className="text-gray-500 italic font-light">can you?</span>
        </h3>
      </div>

      {/* WASTE ITEMS CONTAINER */}
      <div ref={wasteContainerRef} className="absolute inset-0 w-full h-full z-40">
        {wasteData.map((item) => (
          <div 
            key={item.id} 
            className="drag-wrapper absolute" 
            style={{ 
              left: `${item.left}vw`, 
              top: `${item.top}vh`, 
              width: '100px', 
              height: '100px'
            }}
          >
            <div 
              className="drag-handle w-full h-full cursor-grab active:cursor-grabbing touch-none flex items-center justify-center transition-transform hover:scale-110"
              data-id={item.id}
              data-scale={item.scale}
              data-rotation={item.rotation}
              style={{ color: item.color }}
            >
              {item.isTshirt ? (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
                  <path d="M20.66 6.98l-5.66-2.92A2 2 0 0 0 14.1 4h-4.2a2 2 0 0 0-.9.2L3.34 6.98A2 2 0 0 0 2 8.77v2.32c0 .9.6 1.68 1.48 1.9l2.52.63v6.38A2 2 0 0 0 8 22h8a2 2 0 0 0 2-2v-6.38l2.52-.63A2 2 0 0 0 22 11.1V8.77a2 2 0 0 0-1.34-1.79z" />
                </svg>
              ) : (
                <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
                  <path d="M20,10 Q35,5 50,20 T85,25 Q95,50 80,80 T35,85 Q10,75 15,45 Z" />
                </svg>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* FINAL OVERLAY */}
      <div ref={overlay} className="absolute inset-0 w-full h-full bg-[#0c0c0c] z-[80] pointer-events-none opacity-0"></div>
      
      <div ref={finalText} className="absolute z-[90] text-center px-6 pointer-events-none opacity-0 flex flex-col items-center">
        <h3 className="font-black text-white text-[15vw] md:text-[10vw] leading-[0.8]" style={{ textShadow }}>
          There is no <br/> 'way'.
        </h3>
        <p className="mt-12 text-gray-400 text-xs md:text-lg uppercase font-medium tracking-[0.5em] max-w-2xl">
          Every discarded garment leaves a <span className="text-white border-b border-white">permanent mark</span> on our planet.
        </p>
      </div>
    </section>
  );
}
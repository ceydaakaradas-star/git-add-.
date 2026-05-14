"use client";
import { useRef, useEffect, useState, useLayoutEffect } from "react";

/**
 * SoilSection Bileşeni
 * Pamuk üretiminin ilk aşaması: toprak ve pestisit kullanımı.
 * Görsel palet: Koyu Deniz Mavisi, Adaçayı Yeşili ve Kirli Beyaz.
 * Font: %100 Montserrat (Sans-serif) ve 0 Kerning.
 */
export default function SoilSection() {
  const container = useRef(null);
  const text1 = useRef(null);
  const dataWrapper = useRef(null);
  const particles = useRef([]);
  const soilBg = useRef(null);
  const seedRef = useRef(null); 
  const sprayRef = useRef(null); // Aşağı doğru püskürtme efektleri
  const smokeRef = useRef(null); // Yer dumanı/sis
  const [gsapLoaded, setGsapLoaded] = useState(false);

  // GSAP ve ScrollTrigger kütüphanelerini güvenli bir şekilde yükleme
  useEffect(() => {
    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve();
          return;
        }
        const script = document.createElement("script");
        script.src = src;
        script.async = true;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    const initGSAP = async () => {
      try {
        await loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js");
        await loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js");
        
        if (window.gsap && window.ScrollTrigger) {
          window.gsap.registerPlugin(window.ScrollTrigger);
          setGsapLoaded(true);
        }
      } catch (error) {
        console.error("GSAP kütüphanesi yüklenemedi:", error);
      }
    };

    initGSAP();
  }, []);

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

      // ADIM 1: Toprak katmanı yükselir
      tl.to(soilBg.current, { y: "0%", autoAlpha: 1, duration: 2, ease: "power2.out" })
        
        // ADIM 2: Pamuk Tohumu Düşer
        .fromTo(seedRef.current, 
          { y: -600, opacity: 0, rotation: 120, scale: 0.5 }, 
          { y: 0, opacity: 1, rotation: -15, scale: 1, duration: 1.5, ease: "bounce.out" }, 
          "-=1.2"
        )
        
        .to({}, { duration: 0.8 })
        
        // Tohum toprağa gömülür
        .to(seedRef.current, { y: 180, opacity: 0, duration: 1.5, ease: "power2.in" })

        // ADIM 3: Giriş metni belirir
        .fromTo(text1.current, 
          { autoAlpha: 0, y: 30, filter: "blur(15px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.5, ease: "power3.out" }, 
          "<0.5"
        )
        
        .to({}, { duration: 2 }) 

        // ADIM 4: Metin kaybolur
        .to(text1.current, { autoAlpha: 0, y: 150, filter: "blur(10px)", duration: 2, ease: "power2.in" })
        
        // ADIM 5: Veri alanı (%10) gelir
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
        
        // ADIM 6: Patlama ve pestisit saçılımı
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
        
        // ADIM 7: Yukarıdan sprey (Adaçayı Yeşili)
        .fromTo(sprayRef.current,
          { y: "-100vh", opacity: 0 },
          { y: "0vh", opacity: 1, duration: 1.5, ease: "power3.in" },
          "explosion"
        )
        .to(sprayRef.current, { opacity: 0, scaleX: 3, filter: "blur(40px)", duration: 1.5 }, "explosion+=1.5")

        // ADIM 8: Toksik duman bulutu yoğunlaşır
        .fromTo(smokeRef.current, 
          { opacity: 0, scale: 0.5, y: 100 },
          { opacity: 1, scale: 1.8, y: 0, duration: 3.5, ease: "power2.out" }, 
          "explosion+=1"
        )
        
        .fromTo(".side-caption", { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 1.5, ease: "power3.out" }, "explosion+=1.5")
        // Kaynakça animasyonu: Görünürlüğü garantiliyoruz
        .fromTo(".citation-text", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.5, ease: "power2.out" }, "explosion+=1.5")
        .to({}, { duration: 3 });

      // Kaydırma tetikleyici hesaplamalarını yenile
      setTimeout(() => ScrollTrigger.refresh(), 500);
    }, container);

    return () => ctx.revert();
  }, [gsapLoaded]);

  return (
    <section 
      ref={container} 
      className="montserrat-force h-screen w-full flex items-center justify-center relative bg-transparent overflow-hidden z-[40]"
    >
      {/* Montserrat fontunu ve 0 kerning'i EN KESİN şekilde zorlayan CSS bloğu */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&display=swap');
        .montserrat-force, .montserrat-force * {
          font-family: 'Montserrat', sans-serif !important;
          letter-spacing: 0px !important;
        }
      `}} />

      {/* Üst ve Alt Geçiş Gradyanları */}
      <div className="absolute top-0 left-0 w-full h-32 md:h-48 bg-gradient-to-b from-[#013446] to-transparent z-[100] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 md:h-48 bg-gradient-to-t from-[#013446]/60 via-transparent to-transparent z-[100] pointer-events-none"></div>

      {/* Bozulma Etkisi için SVG Filtresi */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <filter id="noise-distortion">
            <feTurbulence id="turbulence" type="fractalNoise" baseFrequency="0.05 0.08" numOctaves="5" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* Toprak Arka Planı */}
      <div 
        ref={soilBg} 
        className="absolute bottom-0 left-0 w-full h-[100vh] z-0"
        style={{
          background: "linear-gradient(to top, #1e3032 0%, #18282b 35%, #0f1c1f 65%, transparent 100%)", 
          transform: "translateY(100%)",
          opacity: 0
        }}
      >
        <div 
          className="absolute inset-0 opacity-40 mix-blend-overlay" 
          style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
          }}
        ></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,_rgba(0,52,70,0.6)_0%,_transparent_70%)]"></div>
      </div>

      {/* Pamuk Tohumu Görseli */}
      <div 
        ref={seedRef} 
        className="absolute z-10 w-[20px] h-[28px] md:w-[30px] md:h-[42px] opacity-0 pointer-events-none"
        style={{ filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.8))" }}
      >
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full transform -rotate-12">
          <path d="M 35 10 C 60 5, 85 20, 95 45 C 100 65, 90 85, 70 95 C 45 105, 15 90, 5 65 C -5 40, 10 15, 35 10 Z" fill="#2a3a3b" />
          <path d="M 35 10 C 25 15, 18 25, 20 35 C 28 28, 35 25, 45 22 C 40 15, 38 12, 35 10 Z" fill="#f5f3ed" opacity="0.95" />
          <path d="M 15 70 Q 25 85 45 85 T 75 70" stroke="#1e3032" strokeWidth="2" fill="none" opacity="0.3" />
        </svg>
      </div>

      {/* Giriş Metni */}
      <h2 
        ref={text1} 
        className="opacity-0 z-10 text-6xl md:text-8xl absolute text-center text-[#abcce5]"
        style={{ filter: "drop-shadow(0 10px 50px rgba(0,0,0,1))" }}
      >
        It begins in the soil.
      </h2>
      
      {/* Pestisit Sprey Etkisi */}
      <div ref={sprayRef} className="absolute top-0 left-0 w-full h-[100vh] z-20 pointer-events-none flex justify-center gap-8 md:gap-20 opacity-0 overflow-visible">
        <div className="w-[15vw] h-[150vh] bg-gradient-to-b from-[#8ea09b]/70 via-[#1e5f6b]/40 to-transparent blur-[20px] origin-top"></div>
        <div className="w-[25vw] h-[150vh] bg-gradient-to-b from-[#abcce5]/60 via-[#1e5f6b]/50 to-transparent blur-[30px] origin-top"></div>
        <div className="w-[15vw] h-[150vh] bg-gradient-to-b from-[#8ea09b]/70 via-[#1e5f6b]/40 to-transparent blur-[20px] origin-top"></div>
      </div>

      {/* Toksik Duman Bulutu */}
      <div 
        ref={smokeRef}
        className="absolute inset-0 flex items-center justify-center opacity-0 scale-50 z-10 pointer-events-none"
      >
        <div 
          className="w-[150vw] h-[150vh] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(142, 160, 155, 0.4) 0%, rgba(30, 95, 107, 0.2) 40%, transparent 70%)",
            filter: "blur(80px)"
          }}
        ></div>
      </div>

      {/* Veri ve Bilgi Alanı */}
      <div ref={dataWrapper} className="opacity-0 z-30 flex flex-col items-center justify-center absolute w-full pointer-events-none scale-95">
        <h3 className="text-2xl md:text-4xl mb-6 text-[#abcce5] uppercase">Cotton uses</h3>
        
        {/* ÇAKIŞMAYI ÖNLEMEK İÇİN 'data-number' SINIFI SİLİNDİ VE GARANTİLİ TAILWIND KULLANILDI */}
        <div 
          className="flex text-6xl md:text-8xl lg:text-[100px] font-bold text-[#f5f3ed] leading-none"
          style={{ 
            filter: "url(#noise-distortion)",
            textShadow: "0 0 80px rgba(171,204,229,0.5)" 
          }} 
        >
          {['1', '0', '%'].map((char, i) => (
            <span key={i} ref={el => { if(el) particles.current[i] = el }} className="inline-block px-1 md:px-2">
              {char}
            </span>
          ))}
        </div>
        
        <h3 className="text-xl md:text-3xl mt-6 text-[#abcce5] uppercase">of the world's insecticides.</h3>
        
        <p className="side-caption opacity-0 absolute top-full mt-24 text-lg md:text-2xl text-center max-w-4xl text-[#f5f3ed] leading-relaxed transform translate-y-10 px-8" style={{ textShadow: "0 4px 8px rgba(0,0,0,0.9)" }}>
          99.7% of farmers report acute pesticide symptoms caused by intensive monoculture and aggressive chemical production.
        </p>
      </div>

      {/* Kaynakça: Konumu biraz daha yukarıya alındı (bottom-[15%]) */}
      <div className="citation-text opacity-0 absolute bottom-[15%] right-[5%] z-[200] w-[240px] md:w-[350px] text-right flex flex-col gap-1 pointer-events-none">
        <p className="text-[10px] md:text-[12px] text-[#f5f3ed]/90 leading-tight" style={{ textShadow: "0 2px 15px rgba(0,0,0,1)" }}>
          According to the International Cotton Advisory Committee (ICAC), cotton accounts for approximately 10.24% of global insecticide use.
        </p>
        <p className="text-[10px] md:text-[12px] text-[#abcce5]/80 italic">
          ICAC Cotton Data Book 2021.
        </p>
      </div>

    </section>
  );
}
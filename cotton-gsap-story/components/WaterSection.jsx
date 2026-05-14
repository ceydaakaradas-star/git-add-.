"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// GSAP eklentilerini güvenli bir şekilde kaydediyoruz
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/**
 * WaterSection Bileşeni
 * Pamuk üretimindeki devasa su tüketimini simüle eder.
 * Görsel palet: Deniz Mavisi, Buz Mavisi ve Kirli Beyaz.
 * Font: Kesin Montserrat (Sans-serif) ve 0 Kerning.
 */
export default function WaterSection() {
  const container = useRef(null);
  const tshirt = useRef(null);
  const waterStream = useRef(null); 
  const tshirtWaterFill = useRef(null);
  const waterBg = useRef(null);
  const waveRef = useRef(null);
  const dataWrapper = useRef(null);
  const numberRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
    // Dalganın sonsuz yatay hareketi
    gsap.to(waveRef.current, {
      xPercent: -50, 
      repeat: -1,
      duration: 3,
      ease: "linear"
    });

    // BAŞLANGIÇ AYARLARI
    gsap.set(tshirt.current, { opacity: 0 });
    gsap.set(waterStream.current, { scaleY: 0 }); 
    gsap.set(tshirtWaterFill.current, { attr: { y: 24 } });
    gsap.set(waterBg.current, { yPercent: -100, autoAlpha: 0.5 });
    gsap.set(dataWrapper.current, { autoAlpha: 1 });
    gsap.set(numberRef.current, { scale: 0.2, rotation: -15, autoAlpha: 0 });
    
    // Açıklama metni için sabit alttan belirme ayarı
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
      // 🌊 Dalgalı şelale ekranı kaplıyor (Palet renkleriyle)
      .to(waterBg.current, { yPercent: 0, autoAlpha: 1, duration: 4, ease: "power2.inOut" }, "waterfallStart")
      .to(tshirt.current, { opacity: 0, scale: 0.8, duration: 2 }, "waterfallStart")
      
      .add("textStart", "waterfallStart+=2") 
      // 💥 DRAMATİK RAKAM
      .to(numberRef.current, { 
        scale: 1, 
        rotation: 0, 
        autoAlpha: 1, 
        duration: 2.5, 
        ease: "elastic.out(1, 0.4)" 
      }, "textStart")
      
      // 💦 METİN (Saydamlıktan hafifçe yukarı çıkarak belirir ve yerinde kalır)
      .to(textRef.current, { 
        y: 0, 
        autoAlpha: 1, 
        duration: 1.5, 
        ease: "power2.out" 
      }, "textStart+=0.4")

      // Kaynakça animasyonu
      .fromTo(".water-citation", 
        { autoAlpha: 0, y: 30 }, 
        { autoAlpha: 1, y: 0, duration: 1.5, ease: "power2.out" }, 
        "textStart+=1"
      )
      
      .to({}, { duration: 2 });

    // ScrollTrigger hesaplamalarını yenile
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

  }, { scope: container });

  return (
    <section 
      ref={container} 
      className="montserrat-force h-screen w-full flex items-center justify-center relative bg-transparent overflow-hidden z-[30]"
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
      <div className="absolute bottom-0 left-0 w-full h-32 md:h-48 bg-gradient-to-t from-[#013446]/40 via-transparent to-transparent z-[100] pointer-events-none"></div>

      {/* 🌊 DALGALI ŞELALE ARKA PLANI */}
      <div
        ref={waterBg}
        className="absolute top-0 left-0 w-full h-[120vh] z-0 flex flex-col"
      >
        <div className="flex-grow w-full bg-gradient-to-b from-[#abcce5] via-[#1e5f6b] to-[#013446]"></div>
        <div className="w-full h-[100px] md:h-[150px] relative overflow-hidden -mt-1">
          <svg ref={waveRef} className="absolute top-0 left-0 w-[200vw] h-full text-[#013446]" viewBox="0 0 2000 100" preserveAspectRatio="none" fill="currentColor">
            <path d="M0 0 L0 50 C 125 100, 125 0, 250 50 C 375 100, 375 0, 500 50 C 625 100, 625 0, 750 50 C 875 100, 875 0, 1000 50 C 1125 100, 1125 0, 1250 50 C 1375 100, 1375 0, 1500 50 C 1625 100, 1625 0, 1750 50 C 1875 100, 1875 0, 2000 50 L 2000 0 Z" />
          </svg>
        </div>
      </div>

      {/* Akış rengi de doldurma rengiyle uyumlu buz mavisi yapıldı */}
      <div ref={waterStream} className="absolute top-0 left-1/2 w-2 bg-[#c3d6e3] -translate-x-1/2 origin-top h-[35vh] z-10 drop-shadow-[0_0_8px_rgba(171,204,229,0.8)]" style={{ borderRadius: '0 0 10px 10px' }}></div>

      {/* 👕 TİŞÖRT */}
      <div ref={tshirt} className="z-20 absolute flex flex-col items-center top-[25%]">
        <svg width="250" height="250" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <clipPath id="tshirt-mask">
              <path d="M20.66 6.98l-5.66-2.92A2 2 0 0 0 14.1 4h-4.2a2 2 0 0 0-.9.2L3.34 6.98A2 2 0 0 0 2 8.77v2.32c0 .9.6 1.68 1.48 1.9l2.52.63v6.38A2 2 0 0 0 8 22h8a2 2 0 0 0 2-2v-6.38l2.52-.63A2 2 0 0 0 22 11.1V8.77a2 2 0 0 0-1.34-1.79z"></path>
            </clipPath>
          </defs>
          <path d="M20.66 6.98l-5.66-2.92A2 2 0 0 0 14.1 4h-4.2a2 2 0 0 0-.9.2L3.34 6.98A2 2 0 0 0 2 8.77v2.32c0 .9.6 1.68 1.48 1.9l2.52.63v6.38A2 2 0 0 0 8 22h8a2 2 0 0 0 2-2v-6.38l2.52-.63A2 2 0 0 0 22 11.1V8.77a2 2 0 0 0-1.34-1.79z" stroke="rgba(255,255,255,0.8)" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round"></path>
          {/* Su doldurma rengi: Buz Mavisi (#abcce5) olarak güncellendi */}
          <rect ref={tshirtWaterFill} x="0" y="24" width="24" height="24" fill="#abcce5" clipPath="url(#tshirt-mask)" opacity="0.9" />
        </svg>
      </div>

      {/* 💧 DEVASA VERİ ALANI */}
      <div ref={dataWrapper} className="z-40 flex flex-col items-center justify-center pointer-events-none w-full px-4 md:px-20 absolute inset-0 text-center">
        
        {/* Devasa rakam, altındaki boşluğu kapamak için lineHeight (satır yüksekliği) düşürüldü */}
        <h2 
          ref={numberRef} 
          className="text-[20vw] md:text-[16vw] lg:text-[14vw] text-white leading-none mb-0 font-bold" 
          style={{ filter: "drop-shadow(0 20px 50px rgba(1,52,70,0.8))", lineHeight: "0.75" }}
        >
          2,700<span className="text-[6vw] md:text-[4vw] lg:text-[30vw] text-white ml-2 font-bold">L</span>
        </h2>
        
        {/* Metin, rakamın hemen altında sabitlenmesi için sıkıca yerleştirildi */}
        <p 
          ref={textRef} 
          className="max-w-2xl text-center text-sm md:text-xl lg:text-2xl text-[#f5f3ed] px-4 font-normal mt-2 sm:mt-4"
          style={{ textShadow: "0 4px 8px rgba(0,0,0,0.9)" }}
        >
          A single t-shirt can consume around 2,700 liters of water—<br className="hidden md:block" />
          the same amount one person drinks in nearly 3 years.
        </p>
        
      </div>

      {/* Kaynakça */}
      <div className="water-citation opacity-0 absolute bottom-[8%] right-[5%] z-[200] w-[240px] md:w-[350px] text-right flex flex-col gap-1 pointer-events-none">
        <p className="text-[10px] md:text-[12px] text-[#f5f3ed]/90 leading-tight font-semibold" style={{ textShadow: "0 2px 15px rgba(0,0,0,1)" }}>
          A single t-shirt can consume around 2,700 liters of water.
        </p>
        <p className="text-[10px] md:text-[12px] text-[#abcce5]/80 italic font-normal">
          (Oxfam, 2024)
        </p>
      </div>

    </section>
  );
}
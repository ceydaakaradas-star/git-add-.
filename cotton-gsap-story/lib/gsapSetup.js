import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Bu kod, animasyonların sadece tarayıcıda çalışmasını garanti eder
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
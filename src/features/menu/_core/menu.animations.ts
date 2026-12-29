import { animate } from "motion";

const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
const anima = (...args: Parameters<typeof animate>) => { if (!quieto) animate(...args); };
const botones = [...document.querySelectorAll<HTMLButtonElement>("nav button")];
const marca = document.querySelector<HTMLElement>("#marca")!;
const escudo = document.querySelector<HTMLElement>("#escudo")!;

function mover(b: HTMLButtonElement, suave: boolean) {
  animate(marca, { x: b.offsetLeft, width: b.offsetWidth },
    suave && !quieto ? { type: "spring", stiffness: 380, damping: 30 } : { duration: 0 });
}

function entrar(sec: Element) {
  sec.querySelectorAll("h2,h3,li,.nota").forEach((el, i) =>
    anima(el, { opacity: [0, 1], x: [28, 0] }, { duration: 0.3, delay: Math.min(i * 0.025, 0.5) }));
  sec.querySelectorAll("h2 b").forEach((el) =>
    anima(el, { scale: [0, 1], rotate: [-12, 0] }, { type: "spring", delay: 0.25 }));
}

function ver(b: HTMLButtonElement, suave = true) {
  botones.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  document.querySelectorAll<HTMLElement>("main section").forEach((s) => (s.hidden = s.id !== b.dataset.s));
  mover(b, suave);
  entrar(document.getElementById(b.dataset.s!)!);
}

botones.forEach((b) => (b.onclick = () => {
  ver(b);
  const y = document.querySelector(".franjas")!.getBoundingClientRect().bottom + scrollY;
  if (scrollY > y) scrollTo(0, y);
}));
addEventListener("resize", () => mover(botones.find((x) => x.getAttribute("aria-pressed") === "true")!, false));

ver(botones[0]!, false);
anima(escudo, { y: [-180, 0], rotate: [-25, 0] }, { type: "spring", stiffness: 160, damping: 11 });
anima("h1", { opacity: [0, 1], scale: [1.4, 1] }, { duration: 0.45, delay: 0.25 });
anima(".franjas", { backgroundPositionX: ["-224px", "0px"] }, { duration: 1.1, ease: "easeOut" });
escudo.onclick = () => anima(escudo, { rotateY: [0, 360] }, { duration: 0.8 });

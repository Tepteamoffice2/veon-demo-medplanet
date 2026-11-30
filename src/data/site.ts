// All facts below come from veon/client.json (company.contacts, products_services, C-006, C-014..C-016, C-020).
// Product names, codes and prices: the "Знижки" block of the client's home page (products_services[2]).
import type { ImageMetadata } from "astro";
import catMedkit from "../assets/items/cat-medkit.png";
import catItems from "../assets/items/cat-items.png";
import catSimulators from "../assets/items/cat-simulators.png";
import catLab from "../assets/items/cat-lab.png";
import catInstrument from "../assets/items/cat-instrument.png";
import catRehab from "../assets/items/cat-rehab.png";
import catSterilization from "../assets/items/cat-sterilization.png";
import tm62 from "../assets/items/tm-62.png";
import f1 from "../assets/items/f-1.png";
import f1Cut from "../assets/items/f-1-cut.png";
import rgd5 from "../assets/items/rgd-5.png";
import rgd5Cut from "../assets/items/rgd-5-cut.png";
import nato from "../assets/items/nato-762.png";

export const FUTURE = "Розділ у розробці";

export interface Phone { label: string; href: string; }
const phone = (raw: string): Phone => {
  const digits = raw.replace(/\D/g, ""); // 38XXXXXXXXXX
  const local = digits.slice(2); // 0XXXXXXXXX
  return { label: `${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6, 8)} ${local.slice(8)}`, href: `tel:+${digits}` };
};

export const phones: Phone[] = [
  "+38 (095) 587 65 16",
  "+38 (068) 514 11 21",
  "+38 (093) 278 74 22",
  "+38 (050) 305 83 84",
  "+38 (067) 440 16 24",
  "+38 (063) 154 01 67",
].map(phone);

/** Header number: the first prefix shown in the client's header (C-004); final choice is R-037. */
export const mainPhone: Phone = phone("+38 (050) 305 83 84");

export const email = "info@medplanet.com.ua";
export const mailOrg = `mailto:${email}?subject=${encodeURIComponent("Запит для організації")}`;
export const mailPick = `mailto:${email}?subject=${encodeURIComponent("Підбір товару")}`;

export const hours = {
  calls: "Дзвінки: пн–пт 9:00–21:00, сб–нд 9:00–18:00",
  callsShort: "пн–пт 9:00–21:00, сб–нд 9:00–18:00",
  consult: "Консультації: щодня 9:00–23:00",
};

export const cities = ["Київ", "Одеса", "Харків", "Ужгород", "Львів", "Дніпро"];

export type DirId = "dir-tactical" | "dir-training" | "dir-medical";
export const dirNames: Record<DirId, string> = {
  "dir-tactical": "Тактична медицина",
  "dir-training": "Навчальне обладнання і макети",
  "dir-medical": "Медичне обладнання",
};

export interface StandItem { n: number; name: string; dir: DirId; img: ImageMetadata; alt: string; photo?: boolean; scale: number; }

/** Hero stand: six real items of the three directions. `photo` = product shot on its own field (not a cut-out). */
export const heroItems: StandItem[] = [
  { n: 1, name: "Тактичні аптечки", dir: "dir-tactical", img: catMedkit, alt: "Тактичні аптечки", scale: 1.25 },
  { n: 2, name: "Комплектуючі аптечок", dir: "dir-tactical", img: catItems, alt: "Турнікети та комплектуючі аптечок", scale: 1.15 },
  { n: 3, name: "Макет гранати Ф-1", dir: "dir-training", img: f1, alt: "Макет ручної осколкової гранати Ф-1", photo: true, scale: 1.3 },
  { n: 4, name: "Макет міни ТМ-62", dir: "dir-training", img: tm62, alt: "Макет протитанкової навчальної міни ТМ-62", photo: true, scale: 1.2 },
  { n: 5, name: "Тренажери, імітатори, набори", dir: "dir-training", img: catSimulators, alt: "Набір-тренажер для відпрацювання навичок", scale: 1.3 },
  { n: 6, name: "Стерилізація", dir: "dir-medical", img: catSterilization, alt: "Бактерицидний опромінювач", scale: 1.2 },
];

export interface Direction {
  id: DirId;
  title: string;
  lede: string;
  items: { img: ImageMetadata; alt: string; photo?: boolean }[];
  groups: string[]; // groups with an item photo, in the same order as items
  more?: string[]; // further groups without a photo
}

export const directions: Direction[] = [
  {
    id: "dir-tactical",
    title: "Тактична медицина",
    lede: "Тактичні аптечки та все, з чого їх збирають: турнікети, помпи й інші комплектуючі.",
    items: [
      { img: catMedkit, alt: "Тактичні аптечки" },
      { img: catItems, alt: "Турнікет, помпа та інші комплектуючі аптечок" },
    ],
    groups: ["Тактичні аптечки", "Комплектуючі аптечок"],
  },
  {
    id: "dir-training",
    title: "Навчальне обладнання і макети",
    lede: "Тренажери, імітатори та макети для занять. Тренажери Medplanet × STEEPEN — ексклюзивне партнерство.",
    items: [
      { img: catSimulators, alt: "Набір-тренажер для відпрацювання навичок" },
      { img: nato, alt: "Макет набою 7,62×51 НАТО у розрізі", photo: true },
      { img: f1Cut, alt: "Макет гранати Ф-1 у розрізі", photo: true },
    ],
    groups: ["Тренажери, імітатори, набори", "Макети зброї", "Макети гранат"],
  },
  {
    id: "dir-medical",
    title: "Медичне обладнання",
    lede: "Обладнання та інструмент для медичних закладів, з установкою, пусконалагодженням і сервісом.",
    items: [
      { img: catLab, alt: "Лабораторний аналізатор" },
      { img: catInstrument, alt: "Медичний інструмент" },
      { img: catRehab, alt: "Ноші-каталка" },
      { img: catSterilization, alt: "Бактерицидний опромінювач" },
    ],
    groups: ["Лабораторне обладнання", "Медичний інструмент", "Іммобілізація і реабілітація", "Стерилізація"],
    more: [
      "Офтальмологія",
      "Кисневе обладнання і ШВЛ",
      "Фізіотерапія",
      "Неонатологія",
      "Кріокамери і медичні холодильники",
      "Рентген і МРТ",
      "Телемедицина",
      "УЗД",
      "Стоматологія",
    ],
  },
];

export interface Offer { name: string; code: string; price: number; old: number; img: ImageMetadata; }
export const offers: Offer[] = [
  { name: "Макет протитанкової навчальної міни ТМ-62", code: "76450", price: 4640, old: 5800, img: tm62 },
  { name: "Макет протипіхотної уламкової ручної гранати дистанційної дії РГД-5 в розрізі", code: "75405", price: 450, old: 750, img: rgd5Cut },
  { name: "Макет протипіхотної уламкової ручної гранати дистанційної дії РГД-5", code: "75403", price: 475, old: 750, img: rgd5 },
  { name: "Макет ручної осколкової гранати Ф-1", code: "75401", price: 475, old: 750, img: f1 },
  { name: "Макет набою для використання у гвинтівках та кулеметах (7,62×51) НАТО (FMJ) у розрізі", code: "75395", price: 500, old: 625, img: nato },
  { name: "Макет гранати навчальної Ф-1 в розрізі", code: "74801", price: 450, old: 810, img: f1Cut },
];

export const uah = (n: number) => `${n.toLocaleString("uk-UA").replace(/\s/g, " ")} ₴`;
export const discount = (o: Offer) => Math.round((1 - o.price / o.old) * 100);

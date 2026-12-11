import type { AreaStatus } from "@/components/sampleData"

export type MockAreaCheckIn = {
  id: string
  areaId: string
  checkedAt: string
  personName: string
  personRole: string
  initials: string
  status: Exclude<AreaStatus, "unchecked">
  description: string
  photos: Array<{ src: string; alt: string; caption: string }>
}

export const mockAreaCheckIns: MockAreaCheckIn[] = [
  {
    id: "checkin-milk-01",
    areaId: "area-1",
    checkedAt: "2026-11-26T07:42:00+01:00",
    personName: "Anders Møller",
    personRole: "Administrator",
    initials: "AM",
    status: "good",
    description: "Dyrene virker rolige, og der er frisk adgang til foder.",
    photos: [{ src: "https://placehold.co/800x500", alt: "Rolige malkekøer ved foderbordet i stalden", caption: "Eksempelbillede fra stalden" }],
  },
  {
    id: "checkin-milk-02",
    areaId: "area-1",
    checkedAt: "2026-11-25T16:08:00+01:00",
    personName: "Sofie Nielsen",
    personRole: "Medarbejder",
    initials: "SN",
    status: "good",
    description: "Foderbordet er fyldt op, og alle drikkekopper fungerer som de skal.",
    photos: [],
  },
  {
    id: "checkin-milk-03",
    areaId: "area-1",
    checkedAt: "2026-11-24T07:16:00+01:00",
    personName: "Mikkel Sørensen",
    personRole: "Medarbejder",
    initials: "MS",
    status: "attention",
    description: "Et par køer blev holdt ekstra øje med under morgenrunden. Ingen yderligere bemærkninger.",
    photos: [],
  },
  {
    id: "checkin-north-01",
    areaId: "area-2",
    checkedAt: "2026-11-26T07:18:00+01:00",
    personName: "Sofie Nielsen",
    personRole: "Medarbejder",
    initials: "SN",
    status: "attention",
    description: "Hegnet mod nord har en løs isolator. Den er markeret til opfølgning inden aften.",
    photos: [{ src: "https://placehold.co/800x500", alt: "Hegn langs den grønne fold med dyr i baggrunden", caption: "Eksempelbillede af hegnet mod nord" }],
  },
  {
    id: "checkin-north-02",
    areaId: "area-2",
    checkedAt: "2026-11-25T15:36:00+01:00",
    personName: "Anders Møller",
    personRole: "Administrator",
    initials: "AM",
    status: "good",
    description: "Folden er tør, og alle dyr er samlet. Vandtruget er fyldt op.",
    photos: [],
  },
  {
    id: "checkin-calf-01",
    areaId: "area-3",
    checkedAt: "2026-11-26T06:54:00+01:00",
    personName: "Line Pedersen",
    personRole: "Dyrlæge",
    initials: "LP",
    status: "concern",
    description: "En kalv hoster. Den holdes under observation, og dyrlægen følger op i løbet af formiddagen.",
    photos: [{ src: "https://placehold.co/800x500", alt: "Kalv, der hviler på rent halm i en stald", caption: "Eksempelbillede fra kalvehuset" }],
  },
  {
    id: "checkin-calf-02",
    areaId: "area-3",
    checkedAt: "2026-11-25T17:30:00+01:00",
    personName: "Mikkel Sørensen",
    personRole: "Medarbejder",
    initials: "MS",
    status: "attention",
    description: "Kalven har fået ekstra strøelse og virker mere rolig. Følg op ved næste runde.",
    photos: [],
  },
  {
    id: "checkin-south-01",
    areaId: "area-4",
    checkedAt: "2026-11-25T17:32:00+01:00",
    personName: "Anders Møller",
    personRole: "Administrator",
    initials: "AM",
    status: "good",
    description: "Vandkarret er fyldt, og hegnet er gået efter. Ingen bemærkninger.",
    photos: [],
  },
  {
    id: "checkin-south-02",
    areaId: "area-4",
    checkedAt: "2026-11-24T08:06:00+01:00",
    personName: "Sofie Nielsen",
    personRole: "Medarbejder",
    initials: "SN",
    status: "good",
    description: "Folden set efter morgenfodring. Græsset og vandforsyningen ser fine ud.",
    photos: [],
  },
]

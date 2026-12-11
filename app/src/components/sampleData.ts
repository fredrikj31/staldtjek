import type { AreaGpsCheckIn } from "@/components/locationUtils"

export type AreaStatus = "good" | "attention" | "concern" | "unchecked"

export type AreaPhoto = {
  id: string
  name: string
  dataUrl: string
}

export type FarmArea = {
  id: string
  name: string
  kind: string
  note: string
  animalCount: number
  status: AreaStatus
  checkedToday: boolean
  lastCheck: string
  animalNotes: string
  photos: AreaPhoto[]
  gpsCheckIn?: AreaGpsCheckIn
}

export type UserRole = "Administrator" | "Medarbejder" | "Dyrlæge"

export type FarmUser = {
  id: string
  name: string
  email: string
  role: UserRole
  initials: string
  status: "Aktiv" | "Afventer"
}

export const initialAreas: FarmArea[] = [
  {
    id: "area-1",
    name: "Malkestalden",
    kind: "Stald",
    note: "Hovedstald · 64 pladser",
    animalCount: 4,
    status: "good",
    checkedToday: true,
    lastCheck: "I dag, 07.42",
    animalNotes: "Dyrene virker rolige, og der er frisk adgang til foder.",
    photos: [],
  },
  {
    id: "area-2",
    name: "Nordfolden",
    kind: "Fold",
    note: "Nordmark · 2,4 ha",
    animalCount: 1,
    status: "attention",
    checkedToday: true,
    lastCheck: "I dag, 07.18",
    animalNotes: "Tjek hegnet langs den nordlige side ved næste områdetjek.",
    photos: [],
  },
  {
    id: "area-3",
    name: "Kalvehuset",
    kind: "Stald",
    note: "Ungdyr · 32 pladser",
    animalCount: 2,
    status: "concern",
    checkedToday: true,
    lastCheck: "I dag, 06.54",
    animalNotes: "En kalv hoster. Følg op med dyrlægen i løbet af formiddagen.",
    photos: [],
  },
  {
    id: "area-4",
    name: "Sydfolden",
    kind: "Fold",
    note: "Sydmark · 1,8 ha",
    animalCount: 1,
    status: "unchecked",
    checkedToday: false,
    lastCheck: "Ikke tjekket i dag",
    animalNotes: "",
    photos: [],
  },
]

export const initialUsers: FarmUser[] = [
  { id: "u-1", name: "Anders Møller", email: "anders@klintgaard.dk", role: "Administrator", initials: "AM", status: "Aktiv" },
  { id: "u-2", name: "Sofie Nielsen", email: "sofie@klintgaard.dk", role: "Medarbejder", initials: "SN", status: "Aktiv" },
  { id: "u-3", name: "Mikkel Sørensen", email: "mikkel@klintgaard.dk", role: "Medarbejder", initials: "MS", status: "Aktiv" },
  { id: "u-4", name: "Line Pedersen", email: "line@klintgaard.dk", role: "Dyrlæge", initials: "LP", status: "Aktiv" },
  { id: "u-5", name: "Jonas Holm", email: "jonas@klintgaard.dk", role: "Medarbejder", initials: "JH", status: "Afventer" },
]

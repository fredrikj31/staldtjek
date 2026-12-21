export type UserRole = "Administrator" | "Medarbejder" | "Dyrlæge";

export type FarmUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  initials: string;
  status: "Aktiv" | "Afventer";
};

export const initialUsers: FarmUser[] = [
  {
    id: "u-1",
    name: "Anders Møller",
    email: "anders@klintgaard.dk",
    role: "Administrator",
    initials: "AM",
    status: "Aktiv",
  },
  {
    id: "u-2",
    name: "Sofie Nielsen",
    email: "sofie@klintgaard.dk",
    role: "Medarbejder",
    initials: "SN",
    status: "Aktiv",
  },
  {
    id: "u-3",
    name: "Mikkel Sørensen",
    email: "mikkel@klintgaard.dk",
    role: "Medarbejder",
    initials: "MS",
    status: "Aktiv",
  },
  {
    id: "u-4",
    name: "Line Pedersen",
    email: "line@klintgaard.dk",
    role: "Dyrlæge",
    initials: "LP",
    status: "Aktiv",
  },
  {
    id: "u-5",
    name: "Jonas Holm",
    email: "jonas@klintgaard.dk",
    role: "Medarbejder",
    initials: "JH",
    status: "Afventer",
  },
];

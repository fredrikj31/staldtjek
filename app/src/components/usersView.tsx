"use client";

import { useMemo, useState } from "react";
import {
  Mail,
  Search,
  ShieldCheck,
  Trash2,
  UserPlus,
  UsersRound,
} from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  initialUsers,
  type FarmUser,
  type UserRole,
} from "@/components/sampleData";

const roles: UserRole[] = ["Administrator", "Medarbejder", "Dyrlæge"];

function RoleSelect({
  role,
  onChange,
}: {
  role: UserRole;
  onChange: (value: UserRole) => void;
}) {
  return (
    <Select
      onValueChange={(value) => value && onChange(value as UserRole)}
      value={role}
    >
      <SelectTrigger
        aria-label={`Skift rolle, nuværende rolle ${role}`}
        className="h-9 w-full min-w-36 sm:w-40"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {roles.map((item) => (
            <SelectItem key={item} value={item}>
              {item}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export function UsersView() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<UserRole>("Medarbejder");

  const filteredUsers = useMemo(
    () =>
      users.filter((user) =>
        `${user.name} ${user.email} ${user.role}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [search, users],
  );

  function updateRole(userId: string, nextRole: UserRole) {
    setUsers((current) =>
      current.map((user) =>
        user.id === userId ? { ...user, role: nextRole } : user,
      ),
    );
    toast.success("Rollen er opdateret");
  }

  function inviteUser(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail) return;
    const initials = trimmedName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
    const newUser: FarmUser = {
      id: `u-${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      role,
      initials,
      status: "Afventer",
    };
    setUsers((current) => [newUser, ...current]);
    setInviteOpen(false);
    setName("");
    setEmail("");
    setRole("Medarbejder");
    toast.success("Invitationen er klar i prototypen");
  }

  function removeUser(user: FarmUser) {
    setUsers((current) => current.filter((item) => item.id !== user.id));
    toast.success(`${user.name} er fjernet fra teamlisten`);
  }

  return (
    <div className="flex flex-col gap-6 sm:gap-7">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">
            Grantoftegaard · Team
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Brugere
          </h1>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
            Invitér gårdens folk, og vælg hvad de kan se og gøre.
          </p>
        </div>
        <Button
          className="min-h-11 rounded-xl"
          onClick={() => setInviteOpen(true)}
          type="button"
        >
          <UserPlus aria-hidden="true" data-icon="inline-start" /> Invitér
          bruger
        </Button>
      </section>

      <section
        aria-label="Teamoversigt"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3"
      >
        <Card>
          <CardContent className="flex items-center justify-between gap-3 p-4">
            <div>
              <p className="text-sm text-muted-foreground">Teammedlemmer</p>
              <p className="mt-1 text-2xl font-semibold">{users.length}</p>
            </div>
            <span className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <UsersRound aria-hidden="true" className="size-5" />
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between gap-3 p-4">
            <div>
              <p className="text-sm text-muted-foreground">Administratorer</p>
              <p className="mt-1 text-2xl font-semibold">
                {users.filter((user) => user.role === "Administrator").length}
              </p>
            </div>
            <span className="flex size-10 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
              <ShieldCheck aria-hidden="true" className="size-5" />
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between gap-3 p-4">
            <div>
              <p className="text-sm text-muted-foreground">
                Afventer invitation
              </p>
              <p className="mt-1 text-2xl font-semibold">
                {users.filter((user) => user.status === "Afventer").length}
              </p>
            </div>
            <span className="flex size-10 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
              <Mail aria-hidden="true" className="size-5" />
            </span>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-base">Gårdens team</CardTitle>
            <CardDescription className="mt-1">
              Administrér adgang og roller
            </CardDescription>
          </div>
          <div className="relative sm:w-64">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <label className="sr-only" htmlFor="user-search">
              Søg efter brugere
            </label>
            <Input
              className="h-10 pl-9"
              id="user-search"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Søg efter navn eller e-mail"
              value={search}
            />
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bruger</TableHead>
                  <TableHead>Adgangsniveau</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-12">
                    <span className="sr-only">Handlinger</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="size-9">
                          <AvatarFallback className="bg-secondary text-xs font-semibold">
                            {user.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <RoleSelect
                        onChange={(nextRole) => updateRole(user.id, nextRole)}
                        role={user.role}
                      />
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          user.status === "Aktiv" ? "secondary" : "outline"
                        }
                      >
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button
                        aria-label={`Fjern ${user.name}`}
                        className="text-muted-foreground"
                        onClick={() => removeUser(user)}
                        size="icon-sm"
                        type="button"
                        variant="ghost"
                      >
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="flex flex-col gap-3 md:hidden">
            {filteredUsers.map((user) => (
              <article className="rounded-2xl border p-3" key={user.id}>
                <div className="flex items-center gap-3">
                  <Avatar className="size-10">
                    <AvatarFallback className="bg-secondary text-xs font-semibold">
                      {user.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{user.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                  <Badge
                    variant={user.status === "Aktiv" ? "secondary" : "outline"}
                  >
                    {user.status}
                  </Badge>
                  <Button
                    aria-label={`Fjern ${user.name}`}
                    onClick={() => removeUser(user)}
                    size="icon-sm"
                    type="button"
                    variant="ghost"
                  >
                    <Trash2 aria-hidden="true" />
                  </Button>
                </div>
                <div className="mt-3">
                  <RoleSelect
                    onChange={(nextRole) => updateRole(user.id, nextRole)}
                    role={user.role}
                  />
                </div>
              </article>
            ))}
          </div>
          {filteredUsers.length === 0 && (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Ingen brugere matcher din søgning.
            </p>
          )}
        </CardContent>
      </Card>

      <Dialog onOpenChange={setInviteOpen} open={inviteOpen}>
        <DialogContent>
          <form className="flex flex-col gap-5" onSubmit={inviteUser}>
            <DialogHeader>
              <DialogTitle>Invitér til Grantoftegaard</DialogTitle>
              <DialogDescription>
                Tilføj en kollega til teamlisten og vælg en rolle.
              </DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="invite-name">Fulde navn</FieldLabel>
                <Input
                  autoComplete="name"
                  id="invite-name"
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Fx Emma Jensen"
                  required
                  value={name}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="invite-email">E-mailadresse</FieldLabel>
                <Input
                  autoComplete="email"
                  id="invite-email"
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="emma@grantoftegaard.dk"
                  required
                  type="email"
                  value={email}
                />
              </Field>
              <Field>
                <FieldLabel>Rolle</FieldLabel>
                <Select
                  onValueChange={(value) => value && setRole(value as UserRole)}
                  value={role}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {roles.map((item) => (
                        <SelectItem key={item} value={item}>
                          {item}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
            <DialogFooter>
              <Button className="min-h-10" type="submit">
                <Mail aria-hidden="true" data-icon="inline-start" /> Send
                invitation
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

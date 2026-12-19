import { useMemo, useState } from "react";
import { Link } from "react-router";
import {
  AlertTriangle,
  Building2,
  Fence,
  History,
  Loader2,
  MapPin,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { AreaStatusBadge } from "@/components/areaStatusBadge";
import { useCreateArea } from "@/api/areas/createArea/useCreateArea";
import { useDeleteArea } from "@/api/areas/deleteArea/useDeleteArea";
import { useListAreas } from "@/api/areas/listAreas/useListAreas";
import { useUpdateArea } from "@/api/areas/updateArea/useUpdateArea";
import { useListChecksByDate } from "@/api/checks/listChecksByDate/useListChecksByDate";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { AreaKindSchema, type Area, type AreaKind } from "@/types/Area";
import type { Check } from "@/types/Check";
import { formatTime, latestCheckByArea, todayKey } from "@/utils/day";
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

type AreaForm = {
  name: string;
  kind: AreaKind;
  description: string;
  animalCount: string;
};

const initialForm: AreaForm = {
  name: "",
  kind: "Stald",
  description: "",
  animalCount: "0",
};

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const describeTodaysCheck = (check: Check | undefined) =>
  check
    ? `Tjekket i dag kl. ${formatTime(check.$createdAt)} af ${check.checkedByName}`
    : "Mangler dagens tjek";

export function FarmView() {
  const isAdmin = useIsAdmin();
  const { data: areas = [], isLoading, isError } = useListAreas();
  const { data: todaysChecks } = useListChecksByDate(todayKey());
  const createArea = useCreateArea();
  const updateArea = useUpdateArea();
  const deleteArea = useDeleteArea();

  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingArea, setEditingArea] = useState<Area | null>(null);
  const [areaForm, setAreaForm] = useState(initialForm);

  const filteredAreas = useMemo(
    () =>
      areas.filter((area) =>
        `${area.name} ${area.kind} ${area.description ?? ""}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [areas, search],
  );
  const totalAnimals = areas.reduce(
    (count, area) => count + area.animalCount,
    0,
  );
  const latestChecks = useMemo(
    () => latestCheckByArea(todaysChecks ?? []),
    [todaysChecks],
  );
  const attentionAreas = areas.filter((area) => {
    const status = latestChecks.get(area.$id)?.status;
    return status === "attention" || status === "concern";
  }).length;
  const isSaving = createArea.isPending || updateArea.isPending;

  function openEditor(area?: Area) {
    setEditingArea(area ?? null);
    setAreaForm(
      area
        ? {
            name: area.name,
            kind: area.kind,
            description: area.description ?? "",
            animalCount: String(area.animalCount),
          }
        : { ...initialForm },
    );
    setDialogOpen(true);
  }

  function saveArea(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = areaForm.name.trim();
    if (!name) return;
    const input = {
      name,
      kind: areaForm.kind,
      description: areaForm.description.trim() || null,
      animalCount: Math.max(0, Math.floor(Number(areaForm.animalCount) || 0)),
    };

    const onSuccess = (message: string) => () => {
      toast.success(message);
      setDialogOpen(false);
    };
    const onError = () => toast.error("Området kunne ikke gemmes. Prøv igen.");

    if (editingArea) {
      updateArea.mutate(
        { id: editingArea.$id, input },
        { onSuccess: onSuccess("Området er opdateret"), onError },
      );
    } else {
      createArea.mutate(input, {
        onSuccess: onSuccess("Området er tilføjet"),
        onError,
      });
    }
  }

  function removeArea(area: Area) {
    deleteArea.mutate(area.$id, {
      onSuccess: () => toast.success(`${area.name} er fjernet`),
      onError: () => toast.error(`${area.name} kunne ikke fjernes. Prøv igen.`),
    });
  }

  return (
    <div className="flex flex-col gap-6 sm:gap-7">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">
            Klintgaard · Hinnerup
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Gårdens områder
          </h1>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
            Administrér stalde, folde og andre områder, og følg med i seneste
            status og noter.
          </p>
        </div>
        {isAdmin && (
          <Button
            className="min-h-11 rounded-xl"
            onClick={() => openEditor()}
            type="button"
          >
            <Plus aria-hidden="true" data-icon="inline-start" />
            Tilføj område
          </Button>
        )}
      </section>

      <section
        aria-label="Gårdens nøgletal"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3"
      >
        <Card>
          <CardContent className="flex-row items-center justify-between gap-3 p-4">
            <div>
              <p className="text-sm text-muted-foreground">Områder</p>
              <p className="mt-1 text-2xl font-semibold">{areas.length}</p>
            </div>
            <span className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <MapPin aria-hidden="true" className="size-5" />
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex-row items-center justify-between gap-3 p-4">
            <div>
              <p className="text-sm text-muted-foreground">
                Dyr fordelt på områder
              </p>
              <p className="mt-1 text-2xl font-semibold">{totalAnimals}</p>
            </div>
            <span className="flex size-10 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
              <Building2 aria-hidden="true" className="size-5" />
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex-row items-center justify-between gap-3 p-4">
            <div>
              <p className="text-sm text-muted-foreground">
                Kræver opmærksomhed
              </p>
              <p className="mt-1 text-2xl font-semibold">{attentionAreas}</p>
            </div>
            <span className="flex size-10 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
              <AlertTriangle aria-hidden="true" className="size-5" />
            </span>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-base">Områdeoversigt</CardTitle>
            <CardDescription className="mt-1">
              Områdetjek, noter og tilknyttet dyreantal
            </CardDescription>
          </div>
          <div className="relative sm:w-64">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <label className="sr-only" htmlFor="farm-search">
              Søg efter område
            </label>
            <Input
              className="h-10 pl-9"
              id="farm-search"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Søg på område eller type"
              value={search}
            />
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          {isLoading ? (
            <p className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
              Henter områder…
            </p>
          ) : isError ? (
            <p className="py-10 text-center text-sm text-destructive">
              Områderne kunne ikke hentes. Prøv at genindlæse siden.
            </p>
          ) : !areas.length ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              {isAdmin
                ? "Der er endnu ingen områder. Tilføj det første område for at komme i gang."
                : "Der er endnu ingen områder."}
            </p>
          ) : filteredAreas.length ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {filteredAreas.map((area) => (
                <article
                  className="rounded-2xl border p-4 transition-colors hover:bg-muted/30"
                  key={area.$id}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      {area.kind === "Fold" ? (
                        <Fence aria-hidden="true" className="size-5" />
                      ) : (
                        <Building2 aria-hidden="true" className="size-5" />
                      )}
                    </span>
                    {isAdmin && (
                      <div className="flex gap-1">
                        <Button
                          aria-label={`Redigér ${area.name}`}
                          onClick={() => openEditor(area)}
                          size="icon-sm"
                          type="button"
                          variant="ghost"
                        >
                          <Pencil aria-hidden="true" />
                        </Button>
                        <Button
                          aria-label={`Slet ${area.name}`}
                          disabled={
                            deleteArea.isPending &&
                            deleteArea.variables === area.$id
                          }
                          onClick={() => removeArea(area)}
                          size="icon-sm"
                          type="button"
                          variant="ghost"
                        >
                          <Trash2 aria-hidden="true" />
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <h2 className="text-sm font-semibold">
                      <Link
                        className="rounded hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        to={`/farm/${area.$id}`}
                      >
                        {area.name}
                      </Link>
                    </h2>
                    <Badge variant="secondary">{area.kind}</Badge>
                    <AreaStatusBadge
                      status={
                        latestChecks.get(area.$id)?.status ?? "unchecked"
                      }
                    />
                  </div>
                  {area.description && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      {area.description}
                    </p>
                  )}
                  <div className="mt-4 flex flex-col gap-3 border-t pt-3">
                    <p className="text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">{`${area.animalCount} dyr`}</span>{" "}
                      tilknyttet <span aria-hidden="true">·</span>{" "}
                      {describeTodaysCheck(latestChecks.get(area.$id))}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Avatar className="size-6">
                        <AvatarFallback className="bg-secondary text-[10px] font-semibold">
                          {getInitials(area.createdByName)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="flex-1">
                        Oprettet af{" "}
                        <span className="font-medium text-foreground">
                          {area.createdByName}
                        </span>
                      </span>
                      <Link
                        className="inline-flex min-h-8 items-center gap-1 rounded-lg px-2 font-medium text-primary hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        to={`/farm/${area.$id}`}
                      >
                        <History aria-hidden="true" className="size-3.5" />
                        Historik
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Ingen områder matcher din søgning.
            </p>
          )}
        </CardContent>
      </Card>

      <Dialog onOpenChange={setDialogOpen} open={dialogOpen}>
        <DialogContent>
          <form className="flex flex-col gap-5" onSubmit={saveArea}>
            <DialogHeader>
              <DialogTitle>
                {editingArea ? "Redigér område" : "Tilføj område"}
              </DialogTitle>
              <DialogDescription>
                Registrér stalde, folde og andre steder, hvor der skal føres
                områdetjek.
              </DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="area-name">Navn</FieldLabel>
                <Input
                  autoFocus
                  id="area-name"
                  maxLength={128}
                  onChange={(event) =>
                    setAreaForm((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  placeholder="Fx Vestfolden"
                  required
                  value={areaForm.name}
                />
              </Field>
              <Field>
                <FieldLabel>Områdetype</FieldLabel>
                <Select
                  onValueChange={(value) => {
                    const kind = AreaKindSchema.safeParse(value);
                    if (kind.success)
                      setAreaForm((current) => ({
                        ...current,
                        kind: kind.data,
                      }));
                  }}
                  value={areaForm.kind}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {AreaKindSchema.options.map((kind) => (
                        <SelectItem key={kind} value={kind}>
                          {kind}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel htmlFor="area-count">
                  Omtrentligt antal dyr
                </FieldLabel>
                <Input
                  id="area-count"
                  max="100000"
                  min="0"
                  onChange={(event) =>
                    setAreaForm((current) => ({
                      ...current,
                      animalCount: event.target.value,
                    }))
                  }
                  type="number"
                  value={areaForm.animalCount}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="area-description">Beskrivelse</FieldLabel>
                <Input
                  id="area-description"
                  maxLength={512}
                  onChange={(event) =>
                    setAreaForm((current) => ({
                      ...current,
                      description: event.target.value,
                    }))
                  }
                  placeholder="Fx Sydmark · 1,5 ha"
                  value={areaForm.description}
                />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <Button className="min-h-10" disabled={isSaving} type="submit">
                {isSaving && (
                  <Loader2
                    aria-hidden="true"
                    className="animate-spin"
                    data-icon="inline-start"
                  />
                )}
                {editingArea ? "Gem ændringer" : "Tilføj område"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

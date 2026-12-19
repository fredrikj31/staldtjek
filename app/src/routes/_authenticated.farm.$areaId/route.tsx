import { Loader2 } from "lucide-react"
import { Navigate, useParams } from "react-router"
import { useListAreas } from "@/api/areas/listAreas/useListAreas"
import { useListAreaChecks } from "@/api/checks/listAreaChecks/useListAreaChecks"
import { AreaDetailView } from "@/components/areaDetailView"

export const AreaDetailRoute = () => {
  const { areaId = "" } = useParams<{ areaId: string }>()
  const areasQuery = useListAreas()
  const checksQuery = useListAreaChecks(areaId)

  if (areasQuery.isLoading || checksQuery.isLoading) {
    return (
      <p className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
        <Loader2 aria-hidden="true" className="size-4 animate-spin" />
        Henter området…
      </p>
    )
  }

  if (areasQuery.isError || checksQuery.isError) {
    return <p className="py-10 text-center text-sm text-destructive">Området kunne ikke hentes. Prøv at genindlæse siden.</p>
  }

  const area = areasQuery.data?.find((item) => item.$id === areaId)
  if (!area) {
    return <Navigate replace to="/farm" />
  }

  return <AreaDetailView area={area} checks={checksQuery.data ?? []} />
}

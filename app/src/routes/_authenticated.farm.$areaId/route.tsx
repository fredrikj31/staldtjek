import { Navigate, useParams } from "react-router"
import { AreaDetailView } from "@/components/areaDetailView"
import { mockAreaCheckIns } from "@/components/mockAreaHistory"
import { initialAreas } from "@/components/sampleData"

export const AreaDetailRoute = () => {
  const { areaId } = useParams<{ areaId: string }>()
  const area = initialAreas.find((item) => item.id === areaId)

  if (!area) {
    return <Navigate replace to="/farm" />
  }

  const checkIns = mockAreaCheckIns
    .filter((checkIn) => checkIn.areaId === area.id)
    .sort((first, second) => new Date(second.checkedAt).getTime() - new Date(first.checkedAt).getTime())

  return <AreaDetailView area={area} checkIns={checkIns} />
}

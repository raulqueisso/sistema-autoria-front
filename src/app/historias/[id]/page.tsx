import { HistoriaService } from "@/lib/services/historia.service"
import HistoriaPage from "@/features/historia"

export default async function Historia({ params }: { params:Promise<{id:string}> }) {
  const { id } = await params;
  const data = await HistoriaService.findById(Number(id))
  return (
      <HistoriaPage data={[data]} />
  )
}

import Card from '@/components/card';
import cardStyles from '@/components/card/card.module.css';
import ListHistoriaPage from '@/features/list_historia';
import { HistoriaService } from '@/lib/services/historia.service';

export default async function Page() {
  const data = await HistoriaService.findAll();

  return (
    <div>
      <Card>
        <h1 className={cardStyles.pageTitle}>Histórias</h1>
      </Card>
      <ListHistoriaPage data = {data} />
    </div>
  );
}
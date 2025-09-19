import { AdaptiveCard, Container } from '@/components/shared';
import InvoicesListTable from './components/InvoicesListTable';

const Invoices = () => {
  return (
    <Container>
      <AdaptiveCard>
        <InvoicesListTable />
      </AdaptiveCard>
    </Container>
  );
};

export default Invoices;
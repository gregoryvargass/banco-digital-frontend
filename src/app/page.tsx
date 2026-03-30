import { DashboardShell } from '@/components/layout/dashboard-shell';
import { Card } from '@/components/ui/card';
import { SectionTitle } from '@/components/ui/section-title';
import { graphqlFetch } from '@/lib/graphql';

type DashboardData = {
  customers: { id: string }[];
  accounts: { id: string; balance: number; currency: string }[];
  transactions: { id: string; type: string; amount: number; currency: string }[];
  exchangeRates: { id: string }[];
};

const DASHBOARD_QUERY = `
  query DashboardQuery {
    customers {
      id
    }
    accounts {
      id
      balance
      currency
    }
    transactions(pagination: { limit: 5, offset: 0 }) {
      id
      type
      amount
      currency
    }
    exchangeRates {
      id
    }
  }
`;

export default async function HomePage() {
  const data = await graphqlFetch<DashboardData>(DASHBOARD_QUERY);

  return (
    <DashboardShell>
      <SectionTitle
        title="Dashboard"
        description="Quick overview of customers, accounts, transactions, and exchange rates."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card title="Customers">
          <p className="text-3xl font-semibold text-slate-950">
            {data.customers.length}
          </p>
        </Card>

        <Card title="Accounts">
          <p className="text-3xl font-semibold text-slate-950">
            {data.accounts.length}
          </p>
        </Card>

        <Card title="Transactions">
          <p className="text-3xl font-semibold text-slate-950">
            {data.transactions.length}
          </p>
        </Card>

        <Card title="Exchange Rates">
          <p className="text-3xl font-semibold text-slate-950">
            {data.exchangeRates.length}
          </p>
        </Card>
      </div>

      <div className="mt-6">
        <Card title="Recent Transactions">
          <div className="space-y-3">
            {data.transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3"
              >
                <div>
                  <p className="font-medium text-slate-900">{transaction.type}</p>
                  <p className="text-sm text-slate-500">{transaction.currency}</p>
                </div>
                <p className="font-semibold text-slate-900">
                  {transaction.amount}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}
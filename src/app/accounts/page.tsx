'use client';

import { useEffect, useState } from 'react';
import { DashboardShell } from '@/components/layout/dashboard-shell';
import { SectionTitle } from '@/components/ui/section-title';
import { Card } from '@/components/ui/card';
import { graphqlFetch } from '@/lib/graphql';
import { Account, Customer } from '@/lib/types';

const GET_ACCOUNTS = `
  query {
    accounts {
      id
      accountNumber
      currency
      balance
      status
      customer {
        id
        firstName
        lastName
      }
    }
  }
`;

const GET_CUSTOMERS = `
  query {
    customers {
      id
      firstName
      lastName
    }
  }
`;

const CREATE_ACCOUNT = `
  mutation CreateAccount($input: CreateAccountInput!) {
    createAccount(createAccountInput: $input) {
      id
      accountNumber
      currency
      balance
    }
  }
`;

export default function AccountsPage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    accountNumber: '',
    currency: 'DOP',
    customerId: '',
  });

  async function loadData() {
    try {
      setLoading(true);

      const [accountsData, customersData] = await Promise.all([
        graphqlFetch<{ accounts: Account[] }>(GET_ACCOUNTS),
        graphqlFetch<{ customers: Customer[] }>(GET_CUSTOMERS),
      ]);

      setAccounts(accountsData.accounts);
      setCustomers(customersData.customers);
    } catch (error) {
      console.error(error);
      alert('Error loading data');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      await graphqlFetch(CREATE_ACCOUNT, {
        input: form,
      });

      setForm({
        accountNumber: '',
        currency: 'DOP',
        customerId: '',
      });

      await loadData();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      alert(error.message);
    }
  }

  return (
    <DashboardShell>
      <SectionTitle
        title="Accounts"
        description="Create and manage bank accounts."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {/* FORM */}
        <Card title="Create Account">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              placeholder="Account Number"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={form.accountNumber}
              onChange={(e) =>
                setForm({ ...form, accountNumber: e.target.value })
              }
              required
            />

            <select
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={form.currency}
              onChange={(e) =>
                setForm({ ...form, currency: e.target.value })
              }
            >
              <option value="DOP">DOP</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>

            <select
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={form.customerId}
              onChange={(e) =>
                setForm({ ...form, customerId: e.target.value })
              }
              required
            >
              <option value="">Select Customer</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.firstName} {c.lastName}
                </option>
              ))}
            </select>

            <button className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:opacity-95 transition">
              Create Account
            </button>
          </form>
        </Card>

        {/* LIST */}
        <Card title="Accounts List">
          {loading ? (
            <p className="text-slate-600">Loading...</p>
          ) : (
            <div className="space-y-3">
              {accounts.map((account) => (
                <div
                  key={account.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                >
                  <p className="font-semibold text-slate-900">
                    {account.accountNumber}
                  </p>

                  <p className="text-sm text-slate-700">
                    {account.currency} • {account.status}
                  </p>

                  <p className="text-sm text-slate-600">
                    Balance: {account.balance}
                  </p>

                  <p className="text-sm text-slate-500">
                    {account.customer?.firstName}{' '}
                    {account.customer?.lastName}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </DashboardShell>
  );
}
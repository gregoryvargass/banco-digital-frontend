'use client';

import { useEffect, useState } from 'react';
import { DashboardShell } from '@/components/layout/dashboard-shell';
import { SectionTitle } from '@/components/ui/section-title';
import { Card } from '@/components/ui/card';
import { graphqlFetch } from '@/lib/graphql';
import { Customer } from '@/lib/types';

const GET_CUSTOMERS = `
  query {
    customers {
      id
      firstName
      lastName
      email
      documentNumber
    }
  }
`;

const CREATE_CUSTOMER = `
  mutation CreateCustomer($input: CreateCustomerInput!) {
    createCustomer(createCustomerInput: $input) {
      id
      firstName
      lastName
      email
    }
  }
`;

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    documentNumber: '',
  });

  async function loadCustomers() {
    try {
      setLoading(true);
      const data = await graphqlFetch<{ customers: Customer[] }>(
        GET_CUSTOMERS,
      );
      setCustomers(data.customers);
    } catch (error) {
      console.error(error);
      alert('Error loading customers');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCustomers();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      await graphqlFetch(CREATE_CUSTOMER, {
        input: form,
      });

      setForm({
        firstName: '',
        lastName: '',
        email: '',
        documentNumber: '',
      });

      await loadCustomers();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      alert(error.message);
    }
  }

  return (
    <DashboardShell>
      <SectionTitle
        title="Customers"
        description="Create and manage customers."
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Create Customer">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              placeholder="First Name"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={form.firstName}
              onChange={(e) =>
                setForm({ ...form, firstName: e.target.value })
              }
              required
            />

            <input
              placeholder="Last Name"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={form.lastName}
              onChange={(e) =>
                setForm({ ...form, lastName: e.target.value })
              }
              required
            />

            <input
              placeholder="Email"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />

            <input
              placeholder="Document Number"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={form.documentNumber}
              onChange={(e) =>
                setForm({ ...form, documentNumber: e.target.value })
              }
              required
            />

            <button className="w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:opacity-95 transition">
              Create Customer
            </button>
          </form>
        </Card>

        <Card title="Customers List">
          {loading ? (
            <p className="text-slate-600">Loading...</p>
          ) : (
            <div className="space-y-3">
              {customers.map((customer) => (
                <div
                  key={customer.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                >
                  <p className="font-semibold text-slate-900">
                    {customer.firstName} {customer.lastName}
                  </p>
                  <p className="text-sm text-slate-700">
                    {customer.email}
                  </p>
                  <p className="text-sm text-slate-600">
                    {customer.documentNumber}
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
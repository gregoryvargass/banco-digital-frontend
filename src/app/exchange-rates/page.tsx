'use client';

import { useEffect, useState } from 'react';
import { DashboardShell } from '@/components/layout/dashboard-shell';
import { SectionTitle } from '@/components/ui/section-title';
import { Card } from '@/components/ui/card';
import { graphqlFetch } from '@/lib/graphql';
import { ExchangeRate } from '@/lib/types';

const GET_EXCHANGE_RATES = `
  query {
    exchangeRates {
      id
      fromCurrency
      toCurrency
      rate
      createdAt
    }
  }
`;

const CREATE_EXCHANGE_RATE = `
  mutation CreateExchangeRate($input: CreateExchangeRateInput!) {
    createExchangeRate(createExchangeRateInput: $input) {
      id
      fromCurrency
      toCurrency
      rate
      createdAt
    }
  }
`;

export default function ExchangeRatesPage() {
  const [exchangeRates, setExchangeRates] = useState<ExchangeRate[]>([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    fromCurrency: 'USD',
    toCurrency: 'DOP',
    rate: '',
  });

  async function loadExchangeRates() {
    try {
      setLoading(true);
      const data = await graphqlFetch<{ exchangeRates: ExchangeRate[] }>(
        GET_EXCHANGE_RATES,
      );
      setExchangeRates(data.exchangeRates);
    } catch (error) {
      console.error(error);
      alert('Error loading exchange rates');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadExchangeRates();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      await graphqlFetch(CREATE_EXCHANGE_RATE, {
        input: {
          ...form,
          rate: Number(form.rate),
        },
      });

      setForm({
        fromCurrency: 'USD',
        toCurrency: 'DOP',
        rate: '',
      });

      await loadExchangeRates();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      alert(error.message);
    }
  }

  return (
    <DashboardShell>
      <SectionTitle
        title="Exchange Rates"
        description="Manage currency conversion rates."
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Create Exchange Rate">
          <form onSubmit={handleSubmit} className="space-y-4">
            <select
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={form.fromCurrency}
              onChange={(e) =>
                setForm({ ...form, fromCurrency: e.target.value })
              }
            >
              <option value="DOP">DOP</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>

            <select
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={form.toCurrency}
              onChange={(e) =>
                setForm({ ...form, toCurrency: e.target.value })
              }
            >
              <option value="DOP">DOP</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>

            <input
              type="number"
              step="0.000001"
              placeholder="Rate"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={form.rate}
              onChange={(e) =>
                setForm({ ...form, rate: e.target.value })
              }
              required
            />

            <button className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:opacity-90 transition">
              Create Exchange Rate
            </button>
          </form>
        </Card>

        <Card title="Exchange Rates List">
          {loading ? (
            <p className="text-slate-600">Loading...</p>
          ) : (
            <div className="space-y-3">
              {exchangeRates.map((rate) => (
                <div
                  key={rate.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                >
                  <p className="font-semibold text-slate-900">
                    {rate.fromCurrency} → {rate.toCurrency}
                  </p>
                  <p className="text-sm text-slate-700">
                    Rate: {rate.rate}
                  </p>
                  <p className="text-xs text-slate-500">
                    {new Date(rate.createdAt).toLocaleString()}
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
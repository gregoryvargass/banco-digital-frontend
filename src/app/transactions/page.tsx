'use client';

import { useEffect, useState } from 'react';
import { DashboardShell } from '@/components/layout/dashboard-shell';
import { SectionTitle } from '@/components/ui/section-title';
import { Card } from '@/components/ui/card';
import { graphqlFetch } from '@/lib/graphql';
import { Account, Transaction } from '@/lib/types';

const GET_ACCOUNTS = `
  query {
    accounts {
      id
      accountNumber
      currency
      balance
      status
    }
  }
`;

const GET_TRANSACTIONS = `
  query {
    transactions(pagination: { limit: 20, offset: 0 }) {
      id
      type
      status
      amount
      currency
      description
      reference
      createdAt
    }
  }
`;

const DEPOSIT = `
  mutation Deposit($input: DepositInput!) {
    deposit(depositInput: $input) {
      id
      amount
      type
      status
    }
  }
`;

const WITHDRAW = `
  mutation Withdraw($input: WithdrawInput!) {
    withdraw(withdrawInput: $input) {
      id
      amount
      type
      status
    }
  }
`;

const TRANSFER = `
  mutation Transfer($input: TransferInput!) {
    transfer(transferInput: $input) {
      id
      amount
      type
      status
    }
  }
`;

export default function TransactionsPage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const [depositForm, setDepositForm] = useState({
    accountId: '',
    amount: '',
    description: '',
  });

  const [withdrawForm, setWithdrawForm] = useState({
    accountId: '',
    amount: '',
    description: '',
  });

  const [transferForm, setTransferForm] = useState({
    sourceAccountId: '',
    destinationAccountId: '',
    amount: '',
    description: '',
  });

  async function loadData() {
    try {
      setLoading(true);

      const [accountsData, transactionsData] = await Promise.all([
        graphqlFetch<{ accounts: Account[] }>(GET_ACCOUNTS),
        graphqlFetch<{ transactions: Transaction[] }>(GET_TRANSACTIONS),
      ]);

      setAccounts(accountsData.accounts);
      setTransactions(transactionsData.transactions);
    } catch (error) {
      console.error(error);
      alert('Error loading transactions data');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleDeposit(e: React.FormEvent) {
    e.preventDefault();

    try {
      await graphqlFetch(DEPOSIT, {
        input: {
          ...depositForm,
          amount: Number(depositForm.amount),
        },
      });

      setDepositForm({
        accountId: '',
        amount: '',
        description: '',
      });

      await loadData();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      alert(error.message);
    }
  }

  async function handleWithdraw(e: React.FormEvent) {
    e.preventDefault();

    try {
      await graphqlFetch(WITHDRAW, {
        input: {
          ...withdrawForm,
          amount: Number(withdrawForm.amount),
        },
      });

      setWithdrawForm({
        accountId: '',
        amount: '',
        description: '',
      });

      await loadData();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      alert(error.message);
    }
  }

  async function handleTransfer(e: React.FormEvent) {
    e.preventDefault();

    try {
      await graphqlFetch(TRANSFER, {
        input: {
          ...transferForm,
          amount: Number(transferForm.amount),
        },
      });

      setTransferForm({
        sourceAccountId: '',
        destinationAccountId: '',
        amount: '',
        description: '',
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
        title="Transactions"
        description="Manage deposits, withdrawals, and transfers."
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <Card title="Deposit">
          <form onSubmit={handleDeposit} className="space-y-4">
            <select
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={depositForm.accountId}
              onChange={(e) =>
                setDepositForm({ ...depositForm, accountId: e.target.value })
              }
              required
            >
              <option value="">Select Account</option>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.accountNumber} - {account.currency}
                </option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Amount"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={depositForm.amount}
              onChange={(e) =>
                setDepositForm({ ...depositForm, amount: e.target.value })
              }
              required
            />

            <input
              placeholder="Description"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-8 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={depositForm.description}
              onChange={(e) =>
                setDepositForm({
                  ...depositForm,
                  description: e.target.value,
                })
              }
            />

            <button className="w-full rounded-lg bg-green-600 px-4 py-2 text-white hover:opacity-80 transition">
              Deposit
            </button>
          </form>
        </Card>

        <Card title="Withdraw">
          <form onSubmit={handleWithdraw} className="space-y-4">
            <select
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={withdrawForm.accountId}
              onChange={(e) =>
                setWithdrawForm({ ...withdrawForm, accountId: e.target.value })
              }
              required
            >
              <option value="">Select Account</option>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.accountNumber} - {account.currency}
                </option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Amount"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={withdrawForm.amount}
              onChange={(e) =>
                setWithdrawForm({ ...withdrawForm, amount: e.target.value })
              }
              required
            />

            <input
              placeholder="Description"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-8 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={withdrawForm.description}
              onChange={(e) =>
                setWithdrawForm({
                  ...withdrawForm,
                  description: e.target.value,
                })
              }
            />

            <button className="w-full rounded-lg bg-red-600 px-4 py-2 text-white hover:opacity-80 transition">
              Withdraw
            </button>
          </form>
        </Card>

        <Card title="Transfer">
          <form onSubmit={handleTransfer} className="space-y-4">
            <select
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={transferForm.sourceAccountId}
              onChange={(e) =>
                setTransferForm({
                  ...transferForm,
                  sourceAccountId: e.target.value,
                })
              }
              required
            >
              <option value="">Source Account</option>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.accountNumber} - {account.currency}
                </option>
              ))}
            </select>

            <select
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={transferForm.destinationAccountId}
              onChange={(e) =>
                setTransferForm({
                  ...transferForm,
                  destinationAccountId: e.target.value,
                })
              }
              required
            >
              <option value="">Destination Account</option>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.accountNumber} - {account.currency}
                </option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Amount"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={transferForm.amount}
              onChange={(e) =>
                setTransferForm({ ...transferForm, amount: e.target.value })
              }
              required
            />

            <input
              placeholder="Description"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500"
              value={transferForm.description}
              onChange={(e) =>
                setTransferForm({
                  ...transferForm,
                  description: e.target.value,
                })
              }
            />

            <button className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:opacity-95 transition">
              Transfer
            </button>
          </form>
        </Card>
      </div>

      <div className="mt-6">
        <Card title="Recent Transactions">
          {loading ? (
            <p className="text-slate-600">Loading...</p>
          ) : (
            <div className="space-y-3">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-slate-900">
                      {transaction.type}
                    </p>
                    <p className="text-sm font-medium text-slate-700">
                      {transaction.amount} {transaction.currency}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600">
                    {transaction.description || 'No description'}
                  </p>

                  <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                    <span>{transaction.status}</span>
                    <span>{new Date(transaction.createdAt).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </DashboardShell>
  );
}
export type Customer = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  documentNumber: string;
  isActive: boolean;
};

export type Account = {
  id: string;
  accountNumber: string;
  currency: 'DOP' | 'USD' | 'EUR';
  status: 'ACTIVE' | 'INACTIVE' | 'BLOCKED';
  balance: number;
  customer?: Customer;
};

export type Transaction = {
  id: string;
  type: 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER';
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  amount: number;
  currency: 'DOP' | 'USD' | 'EUR';
  description?: string;
  reference?: string;
  createdAt: string;
};

export type ExchangeRate = {
  id: string;
  fromCurrency: 'DOP' | 'USD' | 'EUR';
  toCurrency: 'DOP' | 'USD' | 'EUR';
  rate: number;
  createdAt: string;
};
export interface Transaction {
  id: string;
  date: Date;
  type: 'deposit' | 'withdrawal';
  amount: number;
}

export interface Account {
  accountHolder: string;
  accountNumber: string;
  balance: number;
  transactions: Transaction[];
}

export interface Loan {
  id: string;
  clientName: string;
  amount: number;
  interestRate: number;
  term: number;
  creationDate: Date;
}

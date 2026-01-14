import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, signal, effect, inject } from '@angular/core';
import { Loan, Account, Transaction } from './models';

const LOAN_STORAGE_KEY = 'loans';
const ACCOUNT_STORAGE_KEY = 'accounts';

@Injectable({
  providedIn: 'root'
})
export class FinancialService {
  private platformId = inject(PLATFORM_ID);

  // Signals for state management
  loans = signal<Loan[]>(this.loadData<Loan[]>(LOAN_STORAGE_KEY, []));
  accounts = signal<Account[]>(this.loadData<Account[]>(ACCOUNT_STORAGE_KEY, []));

  constructor() {
    // Effects to save data to localStorage whenever it changes
    effect(() => {
      this.saveData(LOAN_STORAGE_KEY, this.loans());
    });
    effect(() => {
      this.saveData(ACCOUNT_STORAGE_KEY, this.accounts());
    });
  }

  // Generic data loading from localStorage
  private loadData<T>(key: string, defaultValue: T): T {
    if (isPlatformBrowser(this.platformId)) {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultValue;
    }
    return defaultValue;
  }

  // Generic data saving to localStorage
  private saveData<T>(key: string, data: T): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(key, JSON.stringify(data));
    }
  }

  // --- Account Methods ---
  addAccount(accountHolder: string, initialBalance: number) {
    const newAccount: Account = {
      accountHolder,
      accountNumber: this.generateAccountNumber(),
      balance: initialBalance,
      transactions: []
    };
    this.accounts.update(accounts => [...accounts, newAccount]);
  }

  makeTransaction(accountNumber: string, type: 'deposit' | 'withdrawal', amount: number): boolean {
    let transactionSuccess = false;
    this.accounts.update(accounts =>
      accounts.map(acc => {
        if (acc.accountNumber === accountNumber) {
          if (type === 'withdrawal' && acc.balance < amount) {
            transactionSuccess = false;
            return acc; // Not enough funds
          }

          const newBalance = type === 'deposit' ? acc.balance + amount : acc.balance - amount;
          const newTransaction: Transaction = {
            id: crypto.randomUUID(),
            date: new Date(),
            type,
            amount,
          };
          transactionSuccess = true;
          return { ...acc, balance: newBalance, transactions: [newTransaction, ...acc.transactions] };
        }
        return acc;
      })
    );
    return transactionSuccess;
  }

  // --- Loan Methods ---
  addLoanAndDeposit(loan: Omit<Loan, 'id'>, targetAccountNumber: string) {
    // 1. Deposit the loan amount into the selected account
    const depositSuccess = this.makeTransaction(targetAccountNumber, 'deposit', loan.amount);

    if (depositSuccess) {
      // 2. Add the loan to the list
      const newLoan = { ...loan, id: crypto.randomUUID() };
      this.loans.update(loans => [...loans, newLoan]);
    }
  }

  private generateAccountNumber(): string {
    return 'ES' + Math.random().toString().slice(2, 12);
  }
}

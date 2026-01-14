export interface Account {
    accountNumber: string;
    accountHolder: string;
    balance: number;
    transactions: Transaction[];
    isNew?: boolean; // Optional flag for animation
}

export interface Transaction {
    id: string;
    date: Date;
    amount: number;
    type: 'deposit' | 'withdrawal';
}

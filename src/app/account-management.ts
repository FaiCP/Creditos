import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { FinancialService } from './financial.service';

@Component({
  selector: 'app-account-management',
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe, DatePipe],
  templateUrl: './account-management.html',
  styleUrls: ['./account-management.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccountManagement {
  private fb = inject(FormBuilder);
  private financialService = inject(FinancialService);

  // Señal para la lista de cuentas del servicio
  accounts = this.financialService.accounts;

  // Formulario para crear una nueva cuenta
  accountForm = this.fb.group({
    accountHolder: ['', Validators.required],
    initialBalance: [0, [Validators.required, Validators.min(0)]]
  });

  // Formulario para realizar transacciones
  transactionForm = this.fb.group({
    amount: [0, [Validators.required, Validators.min(0.01)]]
  });

  // Señal para rastrear la cuenta seleccionada
  selectedAccount = signal<string | null>(null);

  // Añadir una nueva cuenta
  addAccount() {
    if (this.accountForm.valid) {
      const { accountHolder, initialBalance } = this.accountForm.value;
      this.financialService.addAccount(accountHolder!, initialBalance!);
      this.accountForm.reset();
    }
  }

  // Seleccionar una cuenta para ver detalles/transacciones
  selectAccount(accountNumber: string) {
    this.selectedAccount.set(this.selectedAccount() === accountNumber ? null : accountNumber);
  }

  // Gestionar una transacción (depósito o retiro)
  handleTransaction(type: 'deposit' | 'withdrawal') {
    if (this.transactionForm.valid && this.selectedAccount()) {
      const { amount } = this.transactionForm.value;
      const success = this.financialService.makeTransaction(
        this.selectedAccount()!,
        type,
        amount!
      );
      if (success) {
        this.transactionForm.reset();
      }
    }
  }
}

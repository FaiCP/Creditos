import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { FinancialService } from './financial.service';

@Component({
  selector: 'app-loan-management',
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './loan-management.html',
  styleUrls: ['./loan-management.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoanManagement {
  private fb = inject(FormBuilder);
  private financialService = inject(FinancialService);

  // Señales del servicio
  loans = this.financialService.loans;
  accounts = this.financialService.accounts;

  // Formulario para solicitar un nuevo préstamo
  loanForm = this.fb.group({
    amount: [null, [Validators.required, Validators.min(1)]],
    interestRate: [null, [Validators.required, Validators.min(0.1)]],
    term: [null, [Validators.required, Validators.min(1)]],
    targetAccount: ['', Validators.required]
  });

  // Solicitar un nuevo préstamo
  addLoan() {
    if (this.loanForm.valid) {
      const { amount, interestRate, term, targetAccount } = this.loanForm.value;
      const account = this.accounts().find(acc => acc.accountNumber === targetAccount);

      if (targetAccount && account) {
        this.financialService.addLoanAndDeposit(
          {
            clientName: account.accountHolder, // Añadido el nombre del cliente
            amount: amount!,
            interestRate: interestRate!,
            term: term!,
            creationDate: new Date(),
          },
          targetAccount
        );
        this.loanForm.reset();
      }
    }
  }
}

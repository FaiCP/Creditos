import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-loan-calculator',
  imports: [FormsModule],
  templateUrl: './loan-calculator.component.html',
  styleUrls: ['./loan-calculator.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoanCalculatorComponent {
  loanAmount = signal(100000);
  interestRate = signal(5);
  loanTerm = signal(30);
  formSubmitted = signal(false);

  isLoanAmountValid = computed(() => this.loanAmount() > 0);
  isInterestRateValid = computed(() => this.interestRate() > 0);
  isLoanTermValid = computed(() => this.loanTerm() > 0);

  isFormValid = computed(() => 
    this.isLoanAmountValid() && 
    this.isInterestRateValid() && 
    this.isLoanTermValid()
  );

  monthlyPayment = computed(() => {
    if (!this.isFormValid()) {
      return '0.00';
    }
    const principal = this.loanAmount();
    const rate = this.interestRate() / 100 / 12;
    const term = this.loanTerm() * 12;

    const monthly = (principal * rate) / (1 - Math.pow(1 + rate, -term));
    return monthly.toFixed(2);
  });

  onAmountChange(value: number) {
    if (value >= 0) {
      this.loanAmount.set(value);
    }
  }

  onRateChange(value: number) {
    if (value >= 0) {
      this.interestRate.set(value);
    }
  }

  onTermChange(value: number) {
    if (value >= 0) {
      this.loanTerm.set(value);
    }
  }

  reset() {
    this.loanAmount.set(100000);
    this.interestRate.set(5);
    this.loanTerm.set(30);
    this.formSubmitted.set(false);
  }

  calculate() {
    this.formSubmitted.set(true);
  }
}

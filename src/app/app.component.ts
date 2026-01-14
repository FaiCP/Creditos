import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountManagement } from './account-management';
import { LoanManagement } from './loan-management';
import { Dashboard } from './dashboard';

@Component({
  selector: 'app-root',
  imports: [CommonModule, AccountManagement, LoanManagement, Dashboard],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}

import { Component, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialog } from '@angular/material/dialog';
import { LoginComponent } from '../../../components/login/login.component';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [MatToolbarModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss'
})
export class NavComponent {
  readonly dialog = inject(MatDialog);
  
  openDialog(): void {
    this.dialog.open(LoginComponent, {});
  }
}

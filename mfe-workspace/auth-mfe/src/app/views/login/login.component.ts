import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {

  usuario = '';
  password = '';

  constructor(private router: Router) {}

  login() {
    if (this.usuario === 'abogado' && this.password === 'abogado1234') {
      this.router.navigate(['/process/list']);
    } else {
      alert('Credenciales incorrectas');
    }
  }
}
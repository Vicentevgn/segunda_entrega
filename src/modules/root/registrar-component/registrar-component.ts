import { Component } from '@angular/core';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import { MatCardActions } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth-service';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-registrar-component',
  standalone: true,
  imports: [
    MatFormField,
    MatInput,
    MatButton,
    MatCardActions,
    MatLabel,
    MatError,
    MatIcon,
    ReactiveFormsModule,
    RouterLink,
    CommonModule
  ],
  templateUrl: './registrar-component.html',
  styleUrl: './registrar-component.css',
})
export class RegistrarComponent {
  form: FormGroup;

  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  protected onSubmit() {
    if (this.form.valid) {
      const { name, email, password } = this.form.value;

      this.authService.register(name, email, password).subscribe({
        next: (response) => {
          console.log('Registro com sucesso, token', response.message);
          this.authService.setToken(response.message);
          this.snackBar.open('Conta criada com sucesso! Bem-vindo!', 'Fechar', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.router.navigate(['/home']);
        },
        error: (err) => {
          console.log('Registro falhou', err);
          let errorMessage = 'Erro ao criar conta. ';

          if (err.error?.message) {
            errorMessage += err.error.message;
          } else if (err.status === 400) {
            errorMessage += 'Dados inválidos. Verifique se o email já está em uso.';
          } else if (err.status === 409) {
            errorMessage += 'Este email já está cadastrado.';
          } else {
            errorMessage += 'Tente novamente mais tarde.';
          }

          this.snackBar.open(errorMessage, 'Fechar', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        },
      });
    } else {
      this.snackBar.open('Por favor, preencha todos os campos obrigatórios corretamente.', 'Fechar', {
        duration: 3000,
        panelClass: ['warning-snackbar']
      });
    }
  }
}

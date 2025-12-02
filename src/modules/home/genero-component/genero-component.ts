import {Component, OnInit} from '@angular/core';
import {MatButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import { Genero } from '../../../core/models/filme';
import { GeneroService } from '../../../core/services/genero-service';
import {MatError, MatFormField} from '@angular/material/form-field';
import {MatInput, MatLabel} from '@angular/material/input';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'app-genero-component',
  imports: [
    MatIcon,
    MatButton,
    MatFormField,
    MatInput,
    ReactiveFormsModule,
    MatLabel,
    MatError
  ],
  templateUrl: './genero-component.html',
  styleUrl: './genero-component.css',
})
export class GeneroComponent implements OnInit {
  editing = false;

  form: FormGroup = new FormGroup({});
  dados: Genero[] = [];

  constructor(
    private generoService: GeneroService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      id: [null],
      nome: [null, [Validators.required, Validators.minLength(2)]]
    });
  }

  ngOnInit(): void {
    this.loadGeneros();
  }

  private loadGeneros(): void {
    this.generoService.getGeneros().subscribe({
      next: (generos) => {
        this.dados = generos;
      },
      error: (err) => {
        console.error('Failed to fetch generos:', err);
        this.snackBar.open('Erro ao carregar gêneros.', 'Fechar', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  protected adicionarGenero() {
    if (this.form.valid) {
      const {nome} = this.form.value;
      this.generoService.create({nome} as Genero).subscribe({
        next: (genero) => {
          this.dados = [...this.dados, genero];
          this.resetForm();
          this.snackBar.open('Gênero criado com sucesso!', 'Fechar', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (err) => {
          console.error('Failed to create genero:', err);
          this.snackBar.open('Erro ao criar gênero: ' + (err.error?.message || 'Erro desconhecido'), 'Fechar', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        }
      });
    } else {
      this.snackBar.open('Por favor, preencha todos os campos obrigatórios.', 'Fechar', {
        duration: 3000,
        panelClass: ['warning-snackbar']
      });
    }
  }

  protected editarGenero(genero: Genero) {
    this.editing = true;

    this.form.setValue({
      id: genero.id,
      nome: genero.nome
    });
  }

  protected atualizarGenero() {
    if (this.form.valid) {
      const {id, nome} = this.form.value;

      this.generoService.update(id, {id, nome} as Genero).subscribe({
        next: (generoAtualizado) => {
          this.dados = this.dados.map(genero => genero.id === id ? generoAtualizado : genero);
          this.resetForm();
          this.snackBar.open('Gênero atualizado com sucesso!', 'Fechar', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (err) => {
          console.error('Failed to update genero:', err);
          this.snackBar.open('Erro ao atualizar gênero: ' + (err.error?.message || 'Erro desconhecido'), 'Fechar', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
        }
      });
    }
  }

  protected deletarGenero(genero: Genero) {
    if (confirm(`Tem certeza que deseja excluir o gênero "${genero.nome}"?`)) {
      this.generoService.delete(genero.id as number).subscribe({
        next: () => {
          this.dados = this.dados.filter(g => g.id !== genero.id);
          this.snackBar.open('Gênero excluído com sucesso!', 'Fechar', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (err) => {
          console.error('Failed to delete genero:', err);
          this.snackBar.open('Erro ao excluir gênero: ' + (err.error?.message || 'Erro desconhecido'), 'Fechar', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
        }
      });
    }
  }

  protected resetForm() {
    this.form.reset();
    this.editing = false;
  }
}

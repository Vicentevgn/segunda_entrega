import {Component, OnInit} from '@angular/core';
import {MatButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import { Ator } from '../../../core/models/filme';
import { AtorService } from '../../../core/services/ator-service';
import {MatError, MatFormField} from '@angular/material/form-field';
import {MatInput, MatLabel} from '@angular/material/input';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'app-ator-component',
  imports: [
    MatIcon,
    MatButton,
    MatFormField,
    MatInput,
    ReactiveFormsModule,
    MatLabel,
    MatError
  ],
  templateUrl: './ator-component.html',
  styleUrl: './ator-component.css',
})
export class AtorComponent implements OnInit {
  editing = false;

  form: FormGroup = new FormGroup({});
  dados: Ator[] = [];

  constructor(
    private atorService: AtorService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      id: [null],
      nome: [null, [Validators.required, Validators.minLength(2)]],
      biografia: [null]
    });
  }

  ngOnInit(): void {
    this.loadAtores();
  }

  private loadAtores(): void {
    this.atorService.getAtores().subscribe({
      next: (atores) => {
        this.dados = atores;
      },
      error: (err) => {
        console.error('Failed to fetch atores:', err);
        this.snackBar.open('Erro ao carregar atores.', 'Fechar', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  protected adicionarAtor() {
    if (this.form.valid) {
      const {nome, biografia} = this.form.value;
      this.atorService.create({nome, biografia} as Ator).subscribe({
        next: (ator) => {
          this.dados = [...this.dados, ator];
          this.resetForm();
          this.snackBar.open('Ator criado com sucesso!', 'Fechar', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (err) => {
          console.error('Failed to create ator:', err);
          this.snackBar.open('Erro ao criar ator: ' + (err.error?.message || 'Erro desconhecido'), 'Fechar', {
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

  protected editarAtor(ator: Ator) {
    this.editing = true;

    this.form.setValue({
      id: ator.id,
      nome: ator.nome,
      biografia: ator.biografia || ''
    });
  }

  protected atualizarAtor() {
    if (this.form.valid) {
      const {id, nome, biografia} = this.form.value;

      this.atorService.update(id, {id, nome, biografia} as Ator).subscribe({
        next: (atorAtualizado) => {
          this.dados = this.dados.map(ator => ator.id === id ? atorAtualizado : ator);
          this.resetForm();
          this.snackBar.open('Ator atualizado com sucesso!', 'Fechar', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (err) => {
          console.error('Failed to update ator:', err);
          this.snackBar.open('Erro ao atualizar ator: ' + (err.error?.message || 'Erro desconhecido'), 'Fechar', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
        }
      });
    }
  }

  protected deletarAtor(ator: Ator) {
    if (confirm(`Tem certeza que deseja excluir o ator "${ator.nome}"?`)) {
      this.atorService.delete(ator.id as number).subscribe({
        next: () => {
          this.dados = this.dados.filter(a => a.id !== ator.id);
          this.snackBar.open('Ator excluído com sucesso!', 'Fechar', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (err) => {
          console.error('Failed to delete ator:', err);
          this.snackBar.open('Erro ao excluir ator: ' + (err.error?.message || 'Erro desconhecido'), 'Fechar', {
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

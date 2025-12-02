import {Component, OnInit} from '@angular/core';
import {MatButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import { Filme } from '../../../core/models/filme';
import { FilmeService } from '../../../core/services/filme-service';
import {MatError, MatFormField} from '@angular/material/form-field';
import {MatInput, MatLabel} from '@angular/material/input';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-filme-component',
  imports: [
    MatIcon,
    MatButton,
    MatFormField,
    MatInput,
    ReactiveFormsModule,
    MatLabel,
    MatError
  ],
  templateUrl: './aluno-component.html',
  styleUrl: './aluno-component.css',
})
export class FilmeComponent implements OnInit {
  editing = false;

  form: FormGroup = new FormGroup({});
  dados: Filme[] = [];

  constructor(private filmeService: FilmeService, private fb: FormBuilder) {
    this.form = this.fb.group({
      id: [null],
      titulo: [null, [Validators.required]],
      anoLancamento: [null, [Validators.required, Validators.min(1888)]],
      sinopse: [null]
    });
  }

  ngOnInit(): void {
    this.filmeService.getFilmes().subscribe({
      next: (filmes) => {
        this.dados = filmes;
      },
      error: (err) => {
        console.error('Failed to fetch filmes:', err);
      }
    });
  }

  protected adicionarFilme() {
    if (this.form.valid) {
      const {titulo, anoLancamento, sinopse} = this.form.value;
      this.filmeService.create({titulo, anoLancamento, sinopse} as Filme).subscribe({
        next: (filme) => {
          this.dados = [...this.dados, filme];
          this.resetForm();
        },
        error: (err) => {
          console.error('Failed to create filme:', err);
        }
      });
    }
  }

  protected deletarFilme(filme: Filme) {
    this.filmeService.delete(filme.id as number).subscribe({
      next: () => {
        this.dados = this.dados.filter(f => f.id !== filme.id);
      },
      error: (err) => {
        console.error('Failed to delete filme:', err);
      }
    });
  }

  protected editarFilme(filme: Filme) {
    this.editing = true;

    this.form.setValue({
      id: filme.id,
      titulo: filme.titulo,
      anoLancamento: filme.anoLancamento,
      sinopse: filme.sinopse
    });
  }

  protected atualizarFilme() {
    if (this.form.valid) {
      const {id, titulo, anoLancamento, sinopse} = this.form.value;

      this.filmeService.update({id, titulo, anoLancamento, sinopse} as Filme).subscribe({
        next: (filmeAtualizado) => {
          this.dados = this.dados.map(filme => filme.id === id ? filmeAtualizado : filme);
          this.resetForm();
        },
        error: (err) => {
          console.error('Failed to update filme:', err);
        }
      });
    }
  }

  private resetForm() {
    this.form.reset();
    this.editing = false;
  }
}

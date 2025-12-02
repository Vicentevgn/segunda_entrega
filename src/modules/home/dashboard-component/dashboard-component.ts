import {Component, OnInit} from '@angular/core';
import {MatButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import { Filme, Genero, Ator, FilmeAtorDTO } from '../../../core/models/filme';
import { FilmeService } from '../../../core/services/filme-service';
import { GeneroService } from '../../../core/services/genero-service';
import { AtorService } from '../../../core/services/ator-service';
import {MatError, MatFormField} from '@angular/material/form-field';
import {MatInput, MatLabel} from '@angular/material/input';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatSelectModule} from '@angular/material/select';
import {MatOptionModule} from '@angular/material/core';
import {MatChipsModule} from '@angular/material/chips';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'app-dashboard-component',
  imports: [
    MatIcon,
    MatButton,
    MatFormField,
    MatInput,
    ReactiveFormsModule,
    MatLabel,
    MatError,
    MatSelectModule,
    MatOptionModule
  ],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.css',
})
export class DashboardComponent implements OnInit {
  editing = false;

  form: FormGroup = new FormGroup({});
  dados: Filme[] = [];
  generos: Genero[] = [];
  atores: Ator[] = [];
  selectedAtores: {atorId: number, papel: string}[] = [];
  maxAnoLancamento: number;

  constructor(
    private filmeService: FilmeService,
    private generoService: GeneroService,
    private atorService: AtorService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.maxAnoLancamento = new Date().getFullYear() + 5;

    this.form = this.fb.group({
      id: [null],
      titulo: [null, [Validators.required, Validators.minLength(1)]],
      anoLancamento: [null, [Validators.required, Validators.min(1888), Validators.max(this.maxAnoLancamento)]],
      sinopse: [null],
      generosIds: [[]]
    });
  }

  ngOnInit(): void {
    this.loadFilmes();
    this.loadGeneros();
    this.loadAtores();
  }

  private loadFilmes(): void {
    this.filmeService.getFilmes().subscribe({
      next: (filmes) => {
        this.dados = filmes;
      },
      error: (err) => {
        console.error('Failed to fetch filmes:', err);
        this.snackBar.open('Erro ao carregar filmes.', 'Fechar', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  private loadGeneros(): void {
    this.generoService.getGeneros().subscribe({
      next: (generos) => {
        this.generos = generos;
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

  private loadAtores(): void {
    this.atorService.getAtores().subscribe({
      next: (atores) => {
        this.atores = atores;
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

  protected adicionarFilme() {
    // Validações customizadas
    const titulo = this.form.get('titulo')?.value?.trim();
    const anoLancamento = this.form.get('anoLancamento')?.value;
    const sinopse = this.form.get('sinopse')?.value?.trim();

    let errorMessage = '';

    // Validar título
    if (!titulo || titulo.length === 0) {
      errorMessage += 'Título é obrigatório. ';
    }

    // Validar ano de lançamento
    if (!anoLancamento || anoLancamento < 1888) {
      errorMessage += 'Ano de lançamento deve ser válido (mínimo 1888). ';
    }

    // Validar atores - pelo menos um ator deve ser selecionado
    if (this.selectedAtores.length === 0) {
      errorMessage += 'Pelo menos um ator deve ser adicionado ao filme. ';
    }

    // Validar se os atores têm papéis preenchidos
    const atoresSemPapel = this.selectedAtores.filter(ator =>
      !ator.papel || ator.papel.trim().length === 0
    );
    if (atoresSemPapel.length > 0) {
      errorMessage += 'Todos os atores devem ter um papel definido. ';
    }

    // Validar gêneros (opcional, mas se selecionados, devem ser válidos)
    const generosIds = this.form.get('generosIds')?.value || [];
    if (generosIds.length > 0) {
      const generosInvalidos = generosIds.filter((id: number) => !this.generos.find(g => g.id === id));
      if (generosInvalidos.length > 0) {
        errorMessage += 'Gêneros selecionados são inválidos. ';
      }
    }

    if (errorMessage) {
      this.snackBar.open('Erros de validação: ' + errorMessage, 'Fechar', {
        duration: 6000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    if (this.form.valid) {
      const {titulo: tituloForm, anoLancamento: anoForm, sinopse: sinopseForm, generosIds: generosForm} = this.form.value;
      const atores = this.selectedAtores.length > 0 ? this.selectedAtores : undefined;

      this.filmeService.create({
        titulo: tituloForm.trim(),
        anoLancamento: anoForm,
        sinopse: sinopseForm?.trim() || undefined,
        generosIds: generosForm,
        atores
      } as Filme).subscribe({
        next: (filme) => {
          this.dados = [...this.dados, filme];
          this.resetForm();
          this.snackBar.open('Filme criado com sucesso!', 'Fechar', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (err) => {
          console.error('Failed to create filme:', err);
          this.snackBar.open('Erro ao criar filme: ' + (err.error?.message || 'Erro desconhecido'), 'Fechar', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        }
      });
    } else {
      this.snackBar.open('Por favor, corrija os erros no formulário.', 'Fechar', {
        duration: 3000,
        panelClass: ['warning-snackbar']
      });
    }
  }

  protected deletarFilme(filme: Filme) {
    if (confirm(`Tem certeza que deseja excluir o filme "${filme.titulo}"?`)) {
      this.filmeService.delete(filme.id as number).subscribe({
        next: () => {
          this.dados = this.dados.filter(f => f.id !== filme.id);
          this.snackBar.open('Filme excluído com sucesso!', 'Fechar', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (err) => {
          console.error('Failed to delete filme:', err);
          this.snackBar.open('Erro ao excluir filme.', 'Fechar', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
        }
      });
    }
  }

  protected editarFilme(filme: Filme) {
    this.editing = true;

    this.form.setValue({
      id: filme.id,
      titulo: filme.titulo,
      anoLancamento: filme.anoLancamento,
      sinopse: filme.sinopse,
      generosIds: filme.generosIds || []
    });

    // Carregar atores para edição
    this.selectedAtores = filme.atores ? filme.atores.map(ator => ({
      atorId: ator.atorId,
      papel: ator.papel
    })) : [];
  }

  protected atualizarFilme() {
    // Validações customizadas
    const titulo = this.form.get('titulo')?.value?.trim();
    const anoLancamento = this.form.get('anoLancamento')?.value;
    const sinopse = this.form.get('sinopse')?.value?.trim();

    let errorMessage = '';

    // Validar título
    if (!titulo || titulo.length === 0) {
      errorMessage += 'Título é obrigatório. ';
    }

    // Validar ano de lançamento
    if (!anoLancamento || anoLancamento < 1888) {
      errorMessage += 'Ano de lançamento deve ser válido (mínimo 1888). ';
    }

    // Validar atores - pelo menos um ator deve ser selecionado
    if (this.selectedAtores.length === 0) {
      errorMessage += 'Pelo menos um ator deve ser adicionado ao filme. ';
    }

    // Validar se os atores têm papéis preenchidos
    const atoresSemPapel = this.selectedAtores.filter(ator =>
      !ator.papel || ator.papel.trim().length === 0
    );
    if (atoresSemPapel.length > 0) {
      errorMessage += 'Todos os atores devem ter um papel definido. ';
    }

    // Validar gêneros (opcional, mas se selecionados, devem ser válidos)
    const generosIds = this.form.get('generosIds')?.value || [];
    if (generosIds.length > 0) {
      const generosInvalidos = generosIds.filter((id: number) => !this.generos.find(g => g.id === id));
      if (generosInvalidos.length > 0) {
        errorMessage += 'Gêneros selecionados são inválidos. ';
      }
    }

    if (errorMessage) {
      this.snackBar.open('Erros de validação: ' + errorMessage, 'Fechar', {
        duration: 6000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    if (this.form.valid) {
      const {id, titulo: tituloForm, anoLancamento: anoForm, sinopse: sinopseForm, generosIds: generosForm} = this.form.value;
      const atores = this.selectedAtores.length > 0 ? this.selectedAtores : undefined;

      this.filmeService.update({
        id,
        titulo: tituloForm.trim(),
        anoLancamento: anoForm,
        sinopse: sinopseForm?.trim() || undefined,
        generosIds: generosForm,
        atores
      } as Filme).subscribe({
        next: (filmeAtualizado) => {
          this.dados = this.dados.map(filme => filme.id === id ? filmeAtualizado : filme);
          this.resetForm();
          this.snackBar.open('Filme atualizado com sucesso!', 'Fechar', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (err) => {
          console.error('Failed to update filme:', err);
          this.snackBar.open('Erro ao atualizar filme.', 'Fechar', {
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
    this.selectedAtores = [];
  }

  protected addAtor(atorId: number, papel: string) {
    // Validações
    if (!atorId || atorId <= 0) {
      this.snackBar.open('Por favor, selecione um ator válido.', 'Fechar', {
        duration: 3000,
        panelClass: ['warning-snackbar']
      });
      return;
    }

    const papelTrimmed = papel?.trim();
    if (!papelTrimmed || papelTrimmed.length === 0) {
      this.snackBar.open('Por favor, informe o papel do ator.', 'Fechar', {
        duration: 3000,
        panelClass: ['warning-snackbar']
      });
      return;
    }

    // Verificar se o ator existe na lista de atores disponíveis
    if (!this.atores.find(a => a.id === atorId)) {
      this.snackBar.open('Ator selecionado não é válido.', 'Fechar', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    // Verifica se o ator já foi adicionado
    if (this.selectedAtores.find(a => a.atorId === atorId)) {
      this.snackBar.open('Este ator já foi adicionado ao filme.', 'Fechar', {
        duration: 3000,
        panelClass: ['warning-snackbar']
      });
      return;
    }

    this.selectedAtores.push({ atorId, papel: papelTrimmed });
    this.snackBar.open('Ator adicionado com sucesso!', 'Fechar', {
      duration: 2000,
      panelClass: ['success-snackbar']
    });
  }

  protected removeAtor(atorId: number) {
    console.log('Removendo ator:', atorId, 'Atores atuais:', this.selectedAtores.length);

    // Não permitir remover o último ator
    if (this.selectedAtores.length <= 1) {
      console.log('Tentativa de remover último ator bloqueada');
      this.snackBar.open('Não é possível remover todos os atores do filme. Pelo menos um ator deve permanecer.', 'Fechar', {
        duration: 4000,
        panelClass: ['warning-snackbar']
      });
      return;
    }

    const atorRemovido = this.selectedAtores.find(a => a.atorId === atorId);
    console.log('Ator a ser removido:', atorRemovido);

    this.selectedAtores = this.selectedAtores.filter(a => a.atorId !== atorId);
    console.log('Atores após remoção:', this.selectedAtores.length, this.selectedAtores);

    // Verificar se ainda está em modo de edição
    console.log('Modo de edição ainda ativo:', this.editing);
  }

  protected getAtorName(atorId: number): string {
    const ator = this.atores.find(a => a.id === atorId);
    return ator ? ator.nome : 'Ator não encontrado';
  }

  // Propriedade computada para verificar se o formulário é válido incluindo validações customizadas
  get isFormValid(): boolean {
    // Verifica se o formulário do Angular é válido
    if (!this.form.valid) {
      return false;
    }

    // Verifica se pelo menos um ator foi selecionado
    if (this.selectedAtores.length === 0) {
      return false;
    }

    // Verifica se todos os atores têm papéis preenchidos
    const atoresSemPapel = this.selectedAtores.filter(ator =>
      !ator.papel || ator.papel.trim().length === 0
    );
    if (atoresSemPapel.length > 0) {
      return false;
    }

    return true;
  }
}

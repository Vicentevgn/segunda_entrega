export interface Ator {
  id?: number;
  nome: string;
  biografia?: string;
}

export interface FilmeAtorDTO {
  atorId: number;
  papel: string;
}

export interface Genero {
  id?: number;
  nome: string;
}

export interface Filme {
  id?: number;
  titulo: string;
  sinopse?: string;
  anoLancamento: number;
  generosIds?: number[];
  atores?: FilmeAtorDTO[];
}

export interface Cliente {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  cnpj?: string;
  dataCriacao: string;
  dataAtualizacao: string;
}

export type Materia = {
  id: string;
  userId: string;
  nome: string;
  professor: string;
  descricao: string;
  cor: string;
  fotoUri?: string;
  criadoEm?: any;
};

export type MateriaInput = {
  nome: string;
  professor: string;
  descricao: string;
  cor: string;
  fotoUri?: string;
};

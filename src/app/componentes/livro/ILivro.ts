export interface ILivro {
  titulo: string;
  autoria: string;
  favorito: boolean;
  genero: IGenero;
  imagem: string;
}

export interface IGenero {
  id: string;
  value: string;
  livros: ILivro[];
}

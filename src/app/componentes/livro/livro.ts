import { Component, input } from '@angular/core';
import { ILivro } from './ILivro';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-livro',
  imports: [CommonModule],
  templateUrl: './livro.html',
  styleUrl: './livro.css',
})
export class Livro {
  livro = input.required<ILivro>();
  alterarFavorito() {
    this.livro().favorito = !this.livro().favorito;
    console.log('favorito:', this.livro().favorito);
  }
}

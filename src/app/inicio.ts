import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LojaService } from './loja-service';
import { Produto } from './produto';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h2>Produtos disponíveis</h2>
    <ul>
      <li *ngFor="let p of produtos">
        <a [routerLink]="['/produto', p.id]">
          {{ p.nome }} - {{ p.marca }} - R$ {{ p.preco }}
        </a>
      </li>
    </ul>
  `
})
export class InicioComponent {
  private loja = inject(LojaService);
  produtos: Produto[] = [];

  ngOnInit() {
    this.loja.obterProdutos().subscribe(res => {
      this.produtos = res;
    });
  }
}

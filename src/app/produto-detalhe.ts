import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { LojaService } from './loja-service';
import { Produto } from './produto';

@Component({
  selector: 'app-produto-detalhe',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="produto">
      <h2>{{ produto.nome }}</h2>
      <p>Marca: {{ produto.marca }}</p>
      <p>Preço: R$ {{ produto.preco }}</p>
      <p>Quantidade em estoque: {{ produto.quantidade }}</p>
    </div>
  `
})
export class ProdutoDetalheComponent {
  private route = inject(ActivatedRoute);
  private loja = inject(LojaService);

  produto?: Produto;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loja.obterProdutoPorId(id).subscribe(res => {
      this.produto = res;
    });
  }
}

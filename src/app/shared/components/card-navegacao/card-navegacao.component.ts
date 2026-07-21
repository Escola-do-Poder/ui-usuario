import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card-navegacao',
  imports: [
    RouterLink,
  ],
  templateUrl: './card-navegacao.component.html',
  styleUrl: './card-navegacao.component.scss',
})
export class CardNavegacaoComponent {
  public rotaNavegacao = input.required<string>();
  public tituloCard = input.required<string>();
  public descricaoCard = input.required<string>();
}

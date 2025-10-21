import { Component } from '@angular/core';
import { TarefaService } from './TarefaService';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ListaTarefas',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './ListaTarefas.component.html',
})
export class ListaTarefasComponent {
  constructor(public service: TarefaService) {}

  remover(id: number) {
    this.service.remover(id);
  }

  concluir(id: number) {
    this.service.marcarConcluida(id);
  }
}

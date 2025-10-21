import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TarefaService } from './TarefaService';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'CadastrarTarefa',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './CadastrarTarefa.component.html',
})
export class CadastrarTarefaComponent {
  titulo = '';
  descricao = '';

  constructor(private service: TarefaService) {}

  cadastrar() {
    if (!this.titulo.trim()) return;
    this.service.adicionar(this.titulo, this.descricao);
    this.titulo = '';
    this.descricao = '';
  }
}

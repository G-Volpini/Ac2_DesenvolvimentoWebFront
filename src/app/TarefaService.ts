import { Injectable } from '@angular/core';

export interface Tarefa {
    id: number;
    titulo: string;
    descricao?: string; // Isto trata como nao obrigatorio tlgd
    concluida: boolean;
}

@Injectable({ providedIn: 'root' })
export class TarefaService {
    private tarefas: Tarefa[] = []; // Ok
    private idMessage = 1; // Gerar novo ID ok

    listar(): Tarefa[] {
        return this.tarefas; // Lista de tarefas Ok
    }

    adicionar(titulo: string, descricao?: string) {
        const t: Tarefa = {
            id: this.idMessage++, // Testado, isto deu para remover a msg pelo seu ID
            titulo: titulo,
            descricao: descricao,
            concluida: false,
        };
        this.tarefas.push(t);
    }

    remover(id: number) { // Remover Ok
        this.tarefas = this.tarefas.filter((t) => t.id !== id);
    }

    marcarConcluida(id: number) { // Marcar concluida Ok
        const t = this.tarefas.find((x) => x.id === id);
        if (t) {
            t.concluida = true;
        }
    }
}
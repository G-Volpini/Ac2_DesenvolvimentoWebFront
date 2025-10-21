import { Routes } from '@angular/router';
import { CadastrarTarefaComponent } from './CadastrarTarefa.component';
import { ListaTarefasComponent } from './ListaTarefas.component';

export const routes: Routes = [
	{ path: '', component: CadastrarTarefaComponent },
	{ path: 'lista', component: ListaTarefasComponent },
	{ path: '**', redirectTo: '' },
];

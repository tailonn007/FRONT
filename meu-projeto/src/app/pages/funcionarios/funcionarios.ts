import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Funcionario } from '../../funcionarios/funcionario.model';
import { FuncionarioService } from '../../funcionarios/funcionario.service';

@Component({ selector: 'app-funcionarios', imports: [FormsModule], templateUrl: './funcionarios.html', styleUrl: './funcionarios.css' })
export class FuncionariosPage {
  private readonly service = inject(FuncionarioService);
  funcionario: Funcionario = { nome: '', email: '', cpf: '', setor: '', cargo: '', endereco: '' };
  mensagem = '';

  salvar(): void {
    this.service.criar(this.funcionario).subscribe({
      next: () => { this.mensagem = 'Funcionário cadastrado com sucesso!'; this.funcionario = { nome: '', email: '', cpf: '', setor: '', cargo: '', endereco: '' }; },
      error: () => { this.mensagem = 'Não foi possível cadastrar. Confira se a API e o MySQL estão ligados.'; }
    });
  }
}

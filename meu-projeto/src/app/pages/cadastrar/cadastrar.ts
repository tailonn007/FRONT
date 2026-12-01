import { Component, inject, signal } from '@angular/core';
import { ClienteService } from '../../services/cliente.service';
// Se tiver o ficheiro de modelo, importe também:
// import { Cliente } from '../../models/cliente.model';

@Component({
  selector: 'app-cadastrar',
  imports: [],
  templateUrl: './cadastrar.html',
  styleUrl: './cadastrar.css',
})
export class Cadastrar {
  private clienteService = inject(ClienteService);

  // CAMPOS DO FORMULÁRIO LIGADOS AOS INPUTS DO HTML
  nome = signal('');
  email = signal('');
  telefone = signal('');

  // MENSAGEM DE RETORNO
  mensagem = signal('');
  erro = signal('');

  // FUNÇÃO PARA CADASTRAR O CLIENTE
  cadastrarCliente(): void {
    this.mensagem.set('');
    this.erro.set('');

    const novoCliente: any = {
      nome: this.nome(),
      email: this.email(),
      telefone: this.telefone()
    };

    this.clienteService.cadastrar(novoCliente).subscribe({
      next: () => {
        this.nome.set('');
        this.email.set('');
        this.telefone.set('');
        this.mensagem.set('Cliente cadastrado com sucesso!');
      },
      error: (error) => {
        console.log('Erro ao cadastrar cliente:', error);
        this.erro.set('Não foi possível cadastrar o cliente. Verifique os dados e tente novamente.');
      }
    });
  }
}
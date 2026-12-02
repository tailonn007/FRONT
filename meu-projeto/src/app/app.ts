import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({ selector: 'app-root', imports: [FormsModule], templateUrl: './app.html', styleUrl: './app.css' })
export class App {
  funcionario: any = {};
  salvar(): void { window.alert('Funcionário cadastrado!'); }
}

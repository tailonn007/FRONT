import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({ selector: 'app-home', imports: [RouterLink], template: '<main><h1>Gestão de funcionários</h1><p>Cadastre e organize os dados da equipe.</p><a routerLink="/funcionarios">Abrir cadastro</a></main>', styles: ['main{font-family:Arial,sans-serif;max-width:680px;margin:80px auto;padding:24px}a{color:#3157c8}'] })
export class HomePage {}

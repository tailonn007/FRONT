import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Cliente } from '../models/cliente';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private api = inject(HttpClient);
  private url = 'http://localhost:3000/clientes';


  // GET /cliente -> Listar todos os clientes
  listar(): Observable<Cliente[]> {
    return this.api.get<Cliente[]>(this.url);
  }

  // POST /Cliente -> Cadastrar um novo cliente
  cadastrar(cliente: Cliente): Observable<Cliente> {
    return this.api.post<Cliente>(this.url, cliente);
  }
}

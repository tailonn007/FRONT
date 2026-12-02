package com.exemplo.funcionarios.funcionario;

import jakarta.persistence.*;

@Entity
@Table(name = "funcionarios")
public class Funcionario {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  private String nome;
  public String getNome() { return nome; }
  public void setNome(String valor) { this.nome = valor; }
  private String email;
  public String getEmail() { return email; }
  public void setEmail(String valor) { this.email = valor; }
  private String cpf;
  public String getCpf() { return cpf; }
  public void setCpf(String valor) { this.cpf = valor; }
  private String setor;
  public String getSetor() { return setor; }
  public void setSetor(String valor) { this.setor = valor; }
  private String cargo;
  public String getCargo() { return cargo; }
  public void setCargo(String valor) { this.cargo = valor; }
  private String endereco;
  public String getEndereco() { return endereco; }
  public void setEndereco(String valor) { this.endereco = valor; }
}

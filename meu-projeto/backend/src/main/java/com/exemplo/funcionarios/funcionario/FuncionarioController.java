package com.exemplo.funcionarios.funcionario;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/funcionarios")
@CrossOrigin(origins = "http://localhost:4200")
public class FuncionarioController {
  private final FuncionarioRepository repository;
  public FuncionarioController(FuncionarioRepository repository) { this.repository = repository; }
  @GetMapping public List<Funcionario> listar() { return repository.findAll(); }
  @PostMapping public Funcionario criar(@RequestBody Funcionario funcionario) { return repository.save(funcionario); }
}

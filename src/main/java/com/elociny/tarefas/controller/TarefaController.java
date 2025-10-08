package com.elociny.tarefas.controller;

import com.elociny.tarefas.model.Tarefa;
import com.elociny.tarefas.repository.TarefaRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/tarefas")
@CrossOrigin(origins = "*")
public class TarefaController {
    private final TarefaRepository repository;

    public TarefaController(TarefaRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Tarefa> listar() {
        return repository.listarTodas();
    }

    @PostMapping
    public ResponseEntity<?> salvar(@Valid @RequestBody Tarefa tarefa) {
        if (tarefa.getDataTermino() == null) {
            return ResponseEntity.badRequest().body("Data de término é obrigatória");
        }

        if (tarefa.getDataTermino().isBefore(LocalDate.now())) {
            return ResponseEntity.badRequest().body("Data não pode ser no passado");
        }

        Tarefa salva = repository.salvar(tarefa);
        return ResponseEntity.ok(salva);
    }
}

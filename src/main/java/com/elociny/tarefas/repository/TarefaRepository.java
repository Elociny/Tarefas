package com.elociny.tarefas.repository;

import com.elociny.tarefas.model.Tarefa;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Repository
public class TarefaRepository {
    private final Map<Long, Tarefa> tarefas = new HashMap<>();
    private Long contador = 1L;

    public List<Tarefa> listarTodas() {
        return new ArrayList<>(tarefas.values());
    }

    public Tarefa salvar(Tarefa tarefa) {
        if (tarefa.getId() == null) {
            tarefa.setId(contador++);
        }

        tarefas.put(tarefa.getId(), tarefa);
        return tarefa;
    }
}

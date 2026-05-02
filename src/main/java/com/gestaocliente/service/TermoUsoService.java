package com.gestaocliente.service;

import com.gestaocliente.exception.ResourceNotFoundException;
import com.gestaocliente.model.TermoUso;
import com.gestaocliente.repository.TermoUsoRepository;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;

@Service
public class TermoUsoService {

    private final TermoUsoRepository termoUsoRepository;

    public TermoUsoService(TermoUsoRepository termoUsoRepository) {
        this.termoUsoRepository = termoUsoRepository;
    }

    public List<TermoUso> listarTodos() {
        return termoUsoRepository.findAll();
    }

    public TermoUso buscarPorId(String id) {
        return termoUsoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Termo de uso nao encontrado com id: " + id));
    }

    public TermoUso criar(TermoUso termoUso) {
        termoUso.setId(null);
        if (termoUso.getData() == null) {
            termoUso.setData(new Date());
        }
        return termoUsoRepository.save(termoUso);
    }

    public TermoUso atualizar(String id, TermoUso termoUsoAtualizado) {
        TermoUso termoUsoExistente = buscarPorId(id);
        termoUsoExistente.setDescricao(termoUsoAtualizado.getDescricao());
        termoUsoExistente.setData(termoUsoAtualizado.getData() != null ? termoUsoAtualizado.getData() : termoUsoExistente.getData());
        termoUsoExistente.setStatus(termoUsoAtualizado.isStatus());
        return termoUsoRepository.save(termoUsoExistente);
    }

    public void deletar(String id) {
        TermoUso termoUso = buscarPorId(id);
        termoUsoRepository.delete(termoUso);
    }
}

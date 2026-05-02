package com.gestaocliente.controller;

import com.gestaocliente.model.TermoUso;
import com.gestaocliente.service.TermoUsoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping({"/api/termos-uso", "/termos"})
public class TermoUsoController {

    private final TermoUsoService termoUsoService;

    public TermoUsoController(TermoUsoService termoUsoService) {
        this.termoUsoService = termoUsoService;
    }

    @GetMapping
    public ResponseEntity<List<TermoUso>> listarTodos() {
        return ResponseEntity.ok(termoUsoService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TermoUso> buscarPorId(@PathVariable String id) {
        return ResponseEntity.ok(termoUsoService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<TermoUso> criar(@Valid @RequestBody TermoUso termoUso) {
        return ResponseEntity.status(HttpStatus.CREATED).body(termoUsoService.criar(termoUso));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TermoUso> atualizar(@PathVariable String id, @Valid @RequestBody TermoUso termoUso) {
        return ResponseEntity.ok(termoUsoService.atualizar(id, termoUso));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable String id) {
        termoUsoService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}

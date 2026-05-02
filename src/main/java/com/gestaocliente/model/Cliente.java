package com.gestaocliente.model;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "clientes")
public class Cliente {

    @Id
    private String id;

    @NotBlank(message = "O nome e obrigatorio.")
    private String nome;

    @NotBlank(message = "O telefone e obrigatorio.")
    private String telefone;

    @NotBlank(message = "O email e obrigatorio.")
    @Email(message = "Informe um email valido.")
    private String email;

    private boolean termoUso;

    public Cliente() {
    }

    public Cliente(String id, String nome, String telefone, String email, boolean termoUso) {
        this.id = id;
        this.nome = nome;
        this.telefone = telefone;
        this.email = email;
        this.termoUso = termoUso;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getTelefone() {
        return telefone;
    }

    public void setTelefone(String telefone) {
        this.telefone = telefone;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public boolean isTermoUso() {
        return termoUso;
    }

    public void setTermoUso(boolean termoUso) {
        this.termoUso = termoUso;
    }
}

package com.gestaocliente.repository;

import com.gestaocliente.model.TermoUso;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TermoUsoRepository extends MongoRepository<TermoUso, String> {
}

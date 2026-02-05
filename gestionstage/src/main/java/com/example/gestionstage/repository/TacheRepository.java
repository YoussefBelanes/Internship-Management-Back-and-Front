package com.example.gestionstage.repository;

import com.example.gestionstage.Entity.Tache;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TacheRepository extends JpaRepository<Tache, Integer> {
    List<Tache> findByProjetId(Integer projetId);
}

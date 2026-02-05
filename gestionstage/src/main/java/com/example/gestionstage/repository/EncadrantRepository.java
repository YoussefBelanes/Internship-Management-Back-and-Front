package com.example.gestionstage.repository;

import com.example.gestionstage.Entity.Encadrant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EncadrantRepository extends JpaRepository<Encadrant, Integer> {
    boolean existsByUtilisateurId(Integer id);
    Encadrant findByUtilisateurId(Integer utilisateurId);
}

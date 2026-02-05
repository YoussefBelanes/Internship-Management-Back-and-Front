package com.example.gestionstage.repository;

import com.example.gestionstage.Entity.Projet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjetRepository extends JpaRepository<Projet, Integer> {
    List<Projet> findByEncadrant_Id(Integer encadrantId);
}

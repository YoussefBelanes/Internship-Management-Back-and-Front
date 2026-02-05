package com.example.gestionstage.repository;

import com.example.gestionstage.Entity.Stage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StageRepository extends JpaRepository<Stage, Integer> {
    List<Stage> findByEtudiantId(Integer id);
}

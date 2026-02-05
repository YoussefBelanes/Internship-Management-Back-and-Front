package com.example.gestionstage.repository;

import com.example.gestionstage.Entity.SuiviEtape;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface SuiviEtapeRepository extends JpaRepository<SuiviEtape, Integer> {
    List<SuiviEtape> findByStageId(Integer stageId); // utile plus tard

    List<SuiviEtape> findByStageEtudiantId(Integer etudiantId);

    Optional<SuiviEtape> findById(Long id);

    List<SuiviEtape> findByStageEncadrantId(Integer encadrantId);

}


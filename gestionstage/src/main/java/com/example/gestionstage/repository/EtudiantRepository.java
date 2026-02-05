package com.example.gestionstage.repository;

import com.example.gestionstage.Entity.Etudiant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EtudiantRepository extends JpaRepository<Etudiant, Integer> {
    boolean existsByUtilisateurId(Integer id);
    Etudiant findByUtilisateurId(Integer utilisateurId);

}

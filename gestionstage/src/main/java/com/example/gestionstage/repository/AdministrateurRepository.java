package com.example.gestionstage.repository;

import com.example.gestionstage.Entity.Administrateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AdministrateurRepository extends JpaRepository<Administrateur, Integer> {
    boolean existsByUtilisateurId(Integer id);
    Administrateur findByUtilisateurId(Integer utilisateurId);

}

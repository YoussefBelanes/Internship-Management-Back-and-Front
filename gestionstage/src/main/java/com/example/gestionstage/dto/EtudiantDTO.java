package com.example.gestionstage.dto;

import com.example.gestionstage.Entity.Encadrant;
import com.example.gestionstage.Entity.Etudiant;
import com.example.gestionstage.Entity.Utilisateur;

public class EtudiantDTO {
    private Integer id;
    private String filiere;
    private String niveau;
    private Integer utilisateurId;

    public EtudiantDTO(Integer id, String filiere, String niveau, Integer utilisateurId) {
        this.id = id;
        this.filiere = filiere;
        this.niveau = niveau;
        this.utilisateurId = utilisateurId;
    }

    public Etudiant toEntity(Utilisateur utilisateur) {
        return new Etudiant(id, filiere, niveau, utilisateur);
    }

    public static EtudiantDTO fromEntity(Etudiant etudiant) {
        return new EtudiantDTO(
                etudiant.getId(),
                etudiant.getFiliere(),
                etudiant.getNiveau(),
                etudiant.getUtilisateur() != null ? etudiant.getUtilisateur().getId() : null
        );
    }



}

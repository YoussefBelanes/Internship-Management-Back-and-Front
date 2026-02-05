package com.example.gestionstage.dto;

import com.example.gestionstage.Entity.Encadrant;
import com.example.gestionstage.Entity.Utilisateur;

public class EncadrantDTO {
    private Integer id;
    private String specialite;
    private Integer utilisateurId;

    public EncadrantDTO(Integer id, String specialite, Integer utilisateurId) {
        this.id = id;
        this.specialite = specialite;
        this.utilisateurId = utilisateurId;
    }

    public Encadrant toEntity(Utilisateur utilisateur) {
        return new Encadrant(id, specialite, utilisateur);
    }

    public static EncadrantDTO fromEntity(Encadrant encadrant) {
        return new EncadrantDTO(
                encadrant.getId(),
                encadrant.getSpecialite(),
                encadrant.getUtilisateur().getId()
        );
    }
}

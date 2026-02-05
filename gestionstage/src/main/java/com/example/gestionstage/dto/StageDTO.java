package com.example.gestionstage.dto;

import com.example.gestionstage.Entity.Etudiant;
import com.example.gestionstage.Entity.Projet;
import com.example.gestionstage.Entity.Stage;
import lombok.*;

import java.util.Date;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class StageDTO {
    private Integer id;
    private Integer projetId;
    private Integer etudiantId;
    private Float noteFinale;
    private Date dateAffectation;
    private Date dateFin;
    private String typeStage;

    public static StageDTO fromEntity(Stage affectation) {
        return new StageDTO(
                affectation.getId(),
                affectation.getProjet() != null ? affectation.getProjet().getId() : null,
                affectation.getEtudiant() != null ? affectation.getEtudiant().getId() : null,
                affectation.getNoteFinale(),
                affectation.getDateAffectation(),
                affectation.getDateFin(),
                affectation.getTypeStage()
        );
    }

    public Stage toEntity(Projet projet, Etudiant etudiant) {
        Stage affectation = new Stage();
        affectation.setId(this.id);
        affectation.setProjet(projet);
        affectation.setEtudiant(etudiant);
        affectation.setNoteFinale(this.noteFinale);
        affectation.setDateAffectation(this.dateAffectation);
        affectation.setDateFin(this.dateFin);
        affectation.setTypeStage(this.typeStage);
        return affectation;
    }
}

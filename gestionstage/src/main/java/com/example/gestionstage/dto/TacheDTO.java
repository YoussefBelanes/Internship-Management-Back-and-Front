package com.example.gestionstage.dto;

import com.example.gestionstage.Entity.Tache;
import com.example.gestionstage.Entity.Projet;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TacheDTO {
    private Integer id;
    private String titre;
    private String description;
    private Integer ordre;
    private Integer projetId;

    public static TacheDTO fromEntity(Tache etape) {
        return new TacheDTO(
                etape.getId(),
                etape.getTitre(),
                etape.getDescription(),
                etape.getOrdre(),
                etape.getProjet() != null ? etape.getProjet().getId() : null);
    }

    public Tache toEntity(Projet projet) {
        Tache etape = new Tache();
        etape.setId(this.id);
        etape.setTitre(this.titre);
        etape.setDescription(this.description);
        etape.setOrdre(this.ordre);
        etape.setProjet(projet);
        return etape;
    }

}

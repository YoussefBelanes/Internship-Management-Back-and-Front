package com.example.gestionstage.dto;

import com.example.gestionstage.Entity.Encadrant;
import com.example.gestionstage.Entity.Projet;
import com.example.gestionstage.Entity.Tache;
import lombok.*;

import java.util.List;
import java.util.stream.Collectors;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProjetDTO {
    private Integer id;
    private String titre;
    private String description;
    private String technologies;
    private String niveau;

    private Integer encadrantId;
    private String encadrantNom;
    private String encadrantPrenom;

    private List<TacheDTO> taches;

    public static ProjetDTO fromEntity(Projet projet) {
        ProjetDTO dto = new ProjetDTO();
        dto.setId(projet.getId());
        dto.setTitre(projet.getTitre());
        dto.setDescription(projet.getDescription());
        dto.setTechnologies(projet.getTechnologies());
        dto.setNiveau(projet.getNiveau());

        if (projet.getEncadrant() != null) {
            dto.setEncadrantId(projet.getEncadrant().getId());
            if (projet.getEncadrant().getUtilisateur() != null) {
                dto.setEncadrantNom(projet.getEncadrant().getUtilisateur().getNom());
                dto.setEncadrantPrenom(projet.getEncadrant().getUtilisateur().getPrenom());
            }
        }

        if (projet.getTaches() != null) {
            dto.setTaches(
                    projet.getTaches().stream()
                            .map(t -> new TacheDTO(t.getId(), t.getTitre(), t.getDescription(), t.getOrdre(), projet.getId()))
                            .collect(Collectors.toList())
            );
        }

        return dto;
    }

    public Projet toEntity(Encadrant encadrant) {
        Projet projet = new Projet();
        projet.setId(this.id);
        projet.setTitre(this.titre);
        projet.setDescription(this.description);
        projet.setTechnologies(this.technologies);
        projet.setNiveau(this.niveau);
        projet.setEncadrant(encadrant);

        if (this.taches != null) {
            List<Tache> tacheEntities = this.taches.stream().map(tDto -> {
                Tache t = new Tache();
                t.setId(tDto.getId());
                t.setTitre(tDto.getTitre());
                t.setDescription(tDto.getDescription());
                t.setOrdre(tDto.getOrdre());
                t.setProjet(projet);
                return t;
            }).collect(Collectors.toList());

            projet.setTaches(tacheEntities);
        }

        return projet;
    }
}

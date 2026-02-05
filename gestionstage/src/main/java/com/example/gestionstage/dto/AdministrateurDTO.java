package com.example.gestionstage.dto;

import com.example.gestionstage.Entity.Administrateur;
import com.example.gestionstage.Entity.Utilisateur;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AdministrateurDTO {
    private Integer id;
    private Integer utilisateurId;

    public static AdministrateurDTO fromEntity(Administrateur admin) {
        return new AdministrateurDTO(
                admin.getId(),
                admin.getUtilisateur() != null ? admin.getUtilisateur().getId() : null);
    }

    public Administrateur toEntity(Utilisateur utilisateur) {
        Administrateur admin = new Administrateur();
        admin.setId(this.id);
        admin.setUtilisateur(utilisateur);
        return admin;
    }
}
package com.example.gestionstage.dto;
import com.example.gestionstage.Entity.Utilisateur;
import lombok.*;
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UtilisateurDTO {
    private Integer id;
    private String nom;
    private String prenom;
    private String email;

    public static UtilisateurDTO fromEntity(Utilisateur utilisateur) {
        return new UtilisateurDTO(
                utilisateur.getId(),
                utilisateur.getNom(),
                utilisateur.getPrenom(),
                utilisateur.getEmail()
        );
    }

    public Utilisateur toEntity() {
        Utilisateur utilisateur = new Utilisateur();
        utilisateur.setId(this.id);
        utilisateur.setNom(this.nom);
        utilisateur.setPrenom(this.prenom);
        utilisateur.setEmail(this.email);
        return utilisateur;
    }

}

package com.example.gestionstage.Entity;

import jakarta.persistence.*;

@Entity
@Table(name = "administrateur")
public class Administrateur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @OneToOne
    @JoinColumn(name = "id_utilisateur", unique = true, referencedColumnName = "id")
    private Utilisateur utilisateur;

    // Constructeurs
    public Administrateur() {
    }

    public Administrateur(Utilisateur utilisateur) {
        this.utilisateur = utilisateur;
    }

    // Getters et Setters
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Utilisateur getUtilisateur() {
        return utilisateur;
    }

    public void setUtilisateur(Utilisateur utilisateur) {
        this.utilisateur = utilisateur;
    }
}

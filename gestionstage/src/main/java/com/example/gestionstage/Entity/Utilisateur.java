package com.example.gestionstage.Entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "utilisateur")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Utilisateur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(length = 100)
    private String nom;

    @Column(length = 50, nullable = false)
    private String prenom;

    @Column(length = 100, unique = true)
    private String email;

    @Column(name = "mot_de_passe", length = 255)
    private String motDePasse;
}

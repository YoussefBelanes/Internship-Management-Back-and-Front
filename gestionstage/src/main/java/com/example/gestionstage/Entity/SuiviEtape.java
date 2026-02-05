package com.example.gestionstage.Entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;

import java.sql.Date;

@Entity
@Table(name = "suivietape")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SuiviEtape {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "commentaire_encadrant", columnDefinition = "TEXT", nullable = false)
    private String commentaireEncadrant;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tache_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Tache tache;


    @Column(name = "note", nullable = false)
    private double note;

    @Column(name = "date_depot", nullable = false)
    private Date dateDepot;

    @Enumerated(EnumType.STRING)
    @Column(name = "statut", nullable = false)
    private StatutDepot statut;

    @Column(name = "depot", nullable = true)
    private String depot;


    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "stage_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Stage stage;

}

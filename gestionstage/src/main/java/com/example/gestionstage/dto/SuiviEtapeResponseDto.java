package com.example.gestionstage.dto;

import com.example.gestionstage.Entity.SuiviEtape;

import java.util.Date;

public class SuiviEtapeResponseDto {
    private Integer id;
    private String commentaireEncadrant;
    private Date dateDepot;
    private String depot;
    private Double note;
    private String statut;
    private String tacheTitre;
    private Integer stageId;


    private String etudiantNom;
    private String projetTitre;

    public SuiviEtapeResponseDto(SuiviEtape entity) {
        this.id = entity.getId();
        this.commentaireEncadrant = entity.getCommentaireEncadrant();
        this.dateDepot = entity.getDateDepot();
        this.depot = entity.getDepot();
        this.note = entity.getNote();
        this.statut = entity.getStatut() != null ? entity.getStatut().name() : null;
        this.tacheTitre = (entity.getTache() != null) ? entity.getTache().getDescription() : "-";
        this.stageId = (entity.getStage() != null) ? entity.getStage().getId() : null;


        if (entity.getStage() != null) {
            if (entity.getStage().getEtudiant() != null && entity.getStage().getEtudiant().getUtilisateur() != null) {
                var user = entity.getStage().getEtudiant().getUtilisateur();
                this.etudiantNom = user.getPrenom() + " " + user.getNom();
            }

            if (entity.getStage().getProjet() != null) {
                this.projetTitre = entity.getStage().getProjet().getTitre();
            }
        }
    }

    // Getters
    public Integer getId() { return id; }
    public String getCommentaireEncadrant() { return commentaireEncadrant; }
    public Date getDateDepot() { return dateDepot; }
    public String getDepot() { return depot; }
    public Double getNote() { return note; }
    public String getStatut() { return statut; }
    public String getTacheTitre() { return tacheTitre; }
    public Integer getStageId() { return stageId; }
    public String getEtudiantNom() { return etudiantNom; }
    public String getProjetTitre() { return projetTitre; }
}

package com.example.gestionstage.dto;

import java.util.Date;

public class SuiviEtapeDto {
    private String commentaireEncadrant;
    private Date dateDepot;
    private String depot;
    private Integer note;
    private String statut;
    private Integer stageId;
    private Integer tacheId;

    public String getCommentaireEncadrant() { return commentaireEncadrant; }
    public void setCommentaireEncadrant(String commentaireEncadrant) { this.commentaireEncadrant = commentaireEncadrant; }

    public Date getDateDepot() { return dateDepot; }
    public void setDateDepot(Date dateDepot) { this.dateDepot = dateDepot; }

    public String getDepot() { return depot; }
    public void setDepot(String depot) { this.depot = depot; }

    public Integer getNote() { return note; }
    public void setNote(Integer note) { this.note = note; }

    public String getStatut() { return statut; }
    public void setStatut(String statut) { this.statut = statut; }

    public Integer getStageId() { return stageId; }
    public void setStageId(Integer stageId) { this.stageId = stageId; }

    public Integer getTacheId() { return tacheId; }
    public void setTacheId(Integer tacheId) { this.tacheId = tacheId; }
}

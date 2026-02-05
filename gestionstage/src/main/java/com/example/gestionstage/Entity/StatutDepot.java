package com.example.gestionstage.Entity;

public enum StatutDepot {
    Depose, Corrige, Non_depose;

    public static StatutDepot fromString(String statut) {
        for (StatutDepot s : StatutDepot.values()) {
            if (s.name().equalsIgnoreCase(statut.trim())) {
                return s;
            }
        }
        throw new IllegalArgumentException("Valeur StatutDepot invalide : " + statut);
    }
}

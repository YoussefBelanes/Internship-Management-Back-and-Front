package com.example.gestionstage.controller;

import com.example.gestionstage.Entity.Encadrant;
import com.example.gestionstage.Entity.Etudiant;
import com.example.gestionstage.Entity.Utilisateur;
import com.example.gestionstage.repository.EtudiantRepository;
import com.example.gestionstage.repository.UtilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/etudiants")
public class EtudiantController {

    @Autowired
    private EtudiantRepository etudiantRepository;

    @Autowired
    private UtilisateurRepository utilisateurRepository;

    // CREATE
    @PostMapping
    public ResponseEntity<Etudiant> ajouterEtudiant(@RequestBody Etudiant etudiant) {
        try {
            Etudiant saved = etudiantRepository.save(etudiant);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            e.printStackTrace(); // pour voir le détail dans la console
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }


    // READ ALL
    @GetMapping
    public List<Etudiant> getAllEtudiants() {
        return etudiantRepository.findAll();
    }

    // READ BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Etudiant> getEtudiantById(@PathVariable("id") Integer id) {
        Optional<Etudiant> etudiant = etudiantRepository.findById(id);
        return etudiant.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Etudiant> updateEtudiant(@PathVariable("id") Integer id, @RequestBody Etudiant etudiantData) {
        Optional<Etudiant> optionalEtudiant = etudiantRepository.findById(id);
        if (!optionalEtudiant.isPresent()) {
            return ResponseEntity.notFound().build();
        }
        Etudiant etudiant = optionalEtudiant.get();

        // Mettre à jour les champs simples
        etudiant.setFiliere(etudiantData.getFiliere());
        etudiant.setNiveau(etudiantData.getNiveau());

        // Mettre à jour les champs utilisateur (relation)
        Utilisateur utilisateurData = etudiantData.getUtilisateur();
        if (utilisateurData != null) {
            Utilisateur utilisateur = etudiant.getUtilisateur();
            if (utilisateur == null) {
                utilisateur = new Utilisateur();
            }
            utilisateur.setNom(utilisateurData.getNom());
            utilisateur.setPrenom(utilisateurData.getPrenom());
            utilisateur.setEmail(utilisateurData.getEmail());
            // motDePasse si tu souhaites autoriser la modification
            // utilisateur.setMotDePasse(utilisateurData.getMotDePasse());

            // Sauvegarder utilisateur (si besoin, sinon cascade dans Etudiant)
            utilisateurRepository.save(utilisateur);

            etudiant.setUtilisateur(utilisateur);
        }

        Etudiant updated = etudiantRepository.save(etudiant);
        return ResponseEntity.ok(updated);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEtudiant(@PathVariable("id") Integer id) {
        if (!etudiantRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        etudiantRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}

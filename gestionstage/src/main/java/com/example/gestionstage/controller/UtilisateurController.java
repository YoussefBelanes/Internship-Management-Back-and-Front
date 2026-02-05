package com.example.gestionstage.controller;

import com.example.gestionstage.Entity.Utilisateur;
import com.example.gestionstage.Entity.Encadrant;
import com.example.gestionstage.Entity.Etudiant;
import com.example.gestionstage.Entity.Administrateur;
import com.example.gestionstage.repository.UtilisateurRepository;
import com.example.gestionstage.repository.EncadrantRepository;
import com.example.gestionstage.repository.EtudiantRepository;
import com.example.gestionstage.repository.AdministrateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/utilisateurs")
public class UtilisateurController {

    @Autowired
    private UtilisateurRepository utilisateurRepository;

    @Autowired
    private EtudiantRepository etudiantRepository;

    @Autowired
    private EncadrantRepository encadrantRepository;

    @Autowired
    private AdministrateurRepository administrateurRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String motDePasse = credentials.get("motDePasse");
        Utilisateur utilisateur = utilisateurRepository.findByEmail(email);

        if (utilisateur != null && utilisateur.getMotDePasse().equals(motDePasse)) {
            String role = "inconnu";
            Integer roleId = null;

            if (etudiantRepository.existsByUtilisateurId(utilisateur.getId())) {
                role = "etudiant";
                roleId = etudiantRepository.findByUtilisateurId(utilisateur.getId()).getId();
            } else if (encadrantRepository.existsByUtilisateurId(utilisateur.getId())) {
                role = "encadrant";
                roleId = encadrantRepository.findByUtilisateurId(utilisateur.getId()).getId();
            } else if (administrateurRepository.existsByUtilisateurId(utilisateur.getId())) {
                role = "admin";
                roleId = administrateurRepository.findByUtilisateurId(utilisateur.getId()).getId();
            }

            Map<String, Object> response = Map.of(
                    "id", roleId,  // REAL role ID (Encadrant.id, Etudiant.id, etc)
                    "utilisateurId", utilisateur.getId(),
                    "nom", utilisateur.getNom(),
                    "prenom", utilisateur.getPrenom(),
                    "email", utilisateur.getEmail(),
                    "role", role
            );
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Email ou mot de passe incorrect");
        }
    }


    // ✅ CREATE UTILISATEUR
    @PostMapping
    public ResponseEntity<?> create(@RequestBody Utilisateur utilisateur) {
        Utilisateur saved = utilisateurRepository.save(utilisateur);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // ✅ READ ALL
    @GetMapping
    public List<Utilisateur> readAll() {
        return utilisateurRepository.findAll();
    }

    // ✅ READ BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Utilisateur> read(@PathVariable Integer id) {
        return utilisateurRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // ✅ UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Utilisateur> update(@PathVariable Integer id, @RequestBody Utilisateur utilisateur) {
        if (!utilisateurRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        utilisateur.setId(id);
        Utilisateur updated = utilisateurRepository.save(utilisateur);
        return ResponseEntity.ok(updated);
    }

    // ✅ DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        if (!utilisateurRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        utilisateurRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}

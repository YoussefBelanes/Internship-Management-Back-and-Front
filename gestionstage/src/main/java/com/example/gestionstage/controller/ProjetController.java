package com.example.gestionstage.controller;

import com.example.gestionstage.Entity.Encadrant;
import com.example.gestionstage.Entity.Projet;
import com.example.gestionstage.Entity.Tache;
import com.example.gestionstage.repository.EncadrantRepository;
import com.example.gestionstage.repository.ProjetRepository;
import com.example.gestionstage.repository.TacheRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/projets")
public class ProjetController {

    @Autowired
    private ProjetRepository projetRepository;

    @Autowired
    private TacheRepository tacheRepository;

    @Autowired
    private EncadrantRepository encadrantRepository;

    //  CREATE
    @PostMapping
    public ResponseEntity<?> create(@RequestBody Projet projet) {
        // set encadrant manually if needed (optional)
        if (projet.getEncadrant() != null && projet.getEncadrant().getId() != null) {
            Encadrant encadrant = encadrantRepository.findById(projet.getEncadrant().getId()).orElse(null);
            projet.setEncadrant(encadrant);
        }

        if (projet.getTaches() != null) {
            for (Tache t : projet.getTaches()) {
                t.setProjet(projet);
            }
        }

        Projet saved = projetRepository.save(projet);
        return ResponseEntity.status(201).body(saved);
    }

    //  READ ALL
    @GetMapping
    public List<Projet> readAll() {
        return projetRepository.findAll();
    }

    //  READ BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Projet> read(@PathVariable("id") Integer id) {
        Optional<Projet> projet = projetRepository.findById(id);
        return projet.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    //  UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Projet> update(@PathVariable("id") Integer id, @RequestBody Projet projet) {
        if (!projetRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        // update encadrant if needed
        if (projet.getEncadrant() != null && projet.getEncadrant().getId() != null) {
            Encadrant encadrant = encadrantRepository.findById(projet.getEncadrant().getId()).orElse(null);
            projet.setEncadrant(encadrant);
        }

        projet.setId(id);

        if (projet.getTaches() != null) {
            for (Tache t : projet.getTaches()) {
                t.setProjet(projet);
            }
        }

        Projet updated = projetRepository.save(projet);
        return ResponseEntity.ok(updated);
    }

    //  DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable("id") Integer id) {
        if (!projetRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        projetRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // GET BY ENCADRANT
    @GetMapping("/encadrant/{idEncadrant}")
    public List<Projet> getProjetsParEncadrant(@PathVariable("idEncadrant") Integer idEncadrant) {
        return projetRepository.findByEncadrant_Id(idEncadrant);
    }

    // GET TACHES FOR A PROJET
    @GetMapping("/{projetId}/taches")
    public ResponseEntity<List<Tache>> getTachesByProjetId(@PathVariable("projetId") Integer projetId) {
        List<Tache> taches = tacheRepository.findByProjetId(projetId);
        return ResponseEntity.ok(taches);
    }
}

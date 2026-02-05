package com.example.gestionstage.controller;

import com.example.gestionstage.Entity.Encadrant;
import com.example.gestionstage.Entity.Utilisateur;
import com.example.gestionstage.dto.EncadrantDTO;
import com.example.gestionstage.repository.EncadrantRepository;
import com.example.gestionstage.repository.UtilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/encadrants")
public class EncadrantController {

    @Autowired
    private EncadrantRepository encadrantRepository;

    @Autowired
    private UtilisateurRepository utilisateurRepository;

    // CREATE
    @PostMapping
    public ResponseEntity<Encadrant> ajouterEncadrant(@RequestBody Encadrant encadrant) {
        try {
            Encadrant saved = encadrantRepository.save(encadrant);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            e.printStackTrace(); // pour voir le détail dans la console
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }



    // READ ALL
    @GetMapping
    public List<Encadrant> getAllEncadrants() {
        return encadrantRepository.findAll();
    }

    // READ BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Encadrant> getEncadrantById(@PathVariable Integer id) {
        Optional<Encadrant> encadrant = encadrantRepository.findById(id);
        return encadrant.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Encadrant> updateEncadrant(@PathVariable Integer id, @RequestBody Encadrant encadrant) {
        if (!encadrantRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        encadrant.setId(id);
        Encadrant updated = encadrantRepository.save(encadrant);
        return ResponseEntity.ok(updated);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEncadrant(@PathVariable Integer id) {
        if (!encadrantRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        encadrantRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }


}

package com.example.gestionstage.controller;

import com.example.gestionstage.Entity.Administrateur;
import com.example.gestionstage.repository.AdministrateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/administrateurs")
public class AdministrateurController {

    @Autowired
    private AdministrateurRepository repo;

    // CREATE
    @PostMapping
    public ResponseEntity<?> create(@RequestBody Administrateur administrateur) {
        Administrateur saved = repo.save(administrateur);
        return ResponseEntity.status(201).body(saved);
    }

    // READ ALL
    @GetMapping
    public List<Administrateur> readAll() {
        return repo.findAll();
    }

    // READ BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Administrateur> read(@PathVariable Integer id) {
        Optional<Administrateur> administrateur = repo.findById(id);
        return administrateur.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Administrateur> update(@PathVariable Integer id, @RequestBody Administrateur administrateur) {
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        administrateur.setId(id);
        Administrateur updated = repo.save(administrateur);
        return ResponseEntity.ok(updated);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }

}

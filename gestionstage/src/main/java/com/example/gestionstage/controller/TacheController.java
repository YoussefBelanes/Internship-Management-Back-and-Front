package com.example.gestionstage.controller;

import com.example.gestionstage.Entity.Tache;
import com.example.gestionstage.repository.TacheRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/taches")
public class TacheController {

    @Autowired
    private TacheRepository repo;

    // CREATE
    @PostMapping
    public ResponseEntity<?> create(@RequestBody Tache tache) {
        Tache saved = repo.save(tache);
        return ResponseEntity.status(201).body(saved);
    }

    // READ ALL
    @GetMapping
    public List<Tache> readAll() {
        return repo.findAll();
    }

    // READ BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Tache> read(@PathVariable("id") Integer id) {
        Optional<Tache> tache = repo.findById(id);
        return tache.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Tache> update(@PathVariable("id") Integer id, @RequestBody Tache tache) {
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        tache.setId(id);
        Tache updated = repo.save(tache);
        return ResponseEntity.ok(updated);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable("id") Integer id) {
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
    @GetMapping("/projet/{projetId}")
    public List<Tache> getTachesByProjetId(@PathVariable("projetId") Integer projetId) {
        return repo.findByProjetId(projetId);
    }

}

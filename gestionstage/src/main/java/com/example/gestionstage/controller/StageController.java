package com.example.gestionstage.controller;

import com.example.gestionstage.Entity.Stage;
import com.example.gestionstage.dto.ProjetDTO;
import com.example.gestionstage.repository.StageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/stages")
public class StageController {

    @Autowired
    private StageRepository repo;

    // CREATE
    @PostMapping
    public ResponseEntity<?> create(@RequestBody Stage affectation) {
        Stage saved = repo.save(affectation);
        return ResponseEntity.status(201).body(saved);
    }

    // READ ALL
    @GetMapping
    public List<Stage> readAll() {
        return repo.findAll();
    }

    // READ BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Stage> read(@PathVariable("id") Integer id) {
        Optional<Stage> affectation = repo.findById(id);
        return affectation.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Stage> update(@PathVariable("id") Integer id, @RequestBody Stage affectation) {
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        affectation.setId(id);
        Stage updated = repo.save(affectation);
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
    @GetMapping("/etudiant/{id}")
    public ResponseEntity<List<Stage>> getStagesByEtudiantId(@PathVariable("id") Integer id) {
        List<Stage> stages = repo.findByEtudiantId(id);
        return ResponseEntity.ok(stages);
    }
    @GetMapping("/etudiant/{idEtudiant}/projets")
    public List<ProjetDTO> getProjetsByEtudiant(@PathVariable("idEtudiant") Integer idEtudiant) {
        List<Stage> stages = repo.findByEtudiantId(idEtudiant);
        return stages.stream()
                .map(Stage::getProjet)
                .distinct()
                .map(ProjetDTO::fromEntity)
                .collect(Collectors.toList());
    }


}

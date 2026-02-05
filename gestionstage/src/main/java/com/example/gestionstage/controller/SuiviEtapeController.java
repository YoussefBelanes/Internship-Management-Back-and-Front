package com.example.gestionstage.controller;

import com.example.gestionstage.Entity.Stage;
import com.example.gestionstage.Entity.StatutDepot;
import com.example.gestionstage.Entity.SuiviEtape;
import com.example.gestionstage.Entity.Tache;
import com.example.gestionstage.dto.SuiviEtapeDto;
import com.example.gestionstage.dto.SuiviEtapeResponseDto;
import com.example.gestionstage.repository.StageRepository;
import com.example.gestionstage.repository.SuiviEtapeRepository;
import com.example.gestionstage.repository.TacheRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.sql.Date;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/suivietapes")
public class SuiviEtapeController {

    @Autowired
    private SuiviEtapeRepository repo;
    @Autowired
    private StageRepository stageRepository;
    @Autowired
    private TacheRepository tacheRepository;

    // CREATE
    @PostMapping
    public ResponseEntity<SuiviEtape> create(@RequestBody SuiviEtapeDto dto) {
        SuiviEtape suivi = new SuiviEtape();

        suivi.setCommentaireEncadrant(dto.getCommentaireEncadrant());

        if (dto.getDateDepot() != null) {
            suivi.setDateDepot(new java.sql.Date(dto.getDateDepot().getTime()));
        } else {
            suivi.setDateDepot(null);
        }

        suivi.setDepot(dto.getDepot());
        suivi.setNote(dto.getNote());
        suivi.setStatut(StatutDepot.valueOf(dto.getStatut()));

        Stage stage = stageRepository.findById(dto.getStageId())
                .orElseThrow(() -> new RuntimeException("Stage non trouvé avec l'id: " + dto.getStageId()));
        suivi.setStage(stage);

        Tache tache = tacheRepository.findById(dto.getTacheId())
                .orElseThrow(() -> new RuntimeException("Tâche non trouvée avec l'id: " + dto.getTacheId()));
        suivi.setTache(tache);

        SuiviEtape saved = repo.save(suivi);
        return ResponseEntity.status(201).body(saved);
    }

    // READ ALL
    @GetMapping
    public List<SuiviEtape> getAll() {
        return repo.findAll();
    }

    // READ BY ID
    @GetMapping("/{id}")
    public ResponseEntity<SuiviEtape> getById(@PathVariable("id") Integer id) {
        Optional<SuiviEtape> suivi = repo.findById(id);
        return suivi.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateSuivi(@PathVariable("id") Long id, @RequestBody SuiviEtape suiviModifie) {
        Optional<SuiviEtape> optionalSuivi = repo.findById(id);
        if (!optionalSuivi.isPresent()) {
            return ResponseEntity.notFound().build();
        }
        SuiviEtape suivi = optionalSuivi.get();
        suivi.setNote(suiviModifie.getNote());
        suivi.setCommentaireEncadrant(suiviModifie.getCommentaireEncadrant());
        suivi.setStatut(suiviModifie.getStatut());
        repo.save(suivi);
        return ResponseEntity.ok(suivi);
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

    @GetMapping("/stage/{stageId}")
    public List<SuiviEtape> getByStageId(@PathVariable("stageId") Integer stageId) {
        return repo.findByStageId(stageId);
    }

    @GetMapping("/etudiant/{etudiantId}")
    public List<SuiviEtapeResponseDto> getByEtudiant(@PathVariable("etudiantId") Integer etudiantId) {
        List<SuiviEtape> suivis = repo.findByStageEtudiantId(etudiantId);
        return suivis.stream()
                .map(SuiviEtapeResponseDto::new)
                .collect(Collectors.toList());
    }

    @GetMapping("/encadrant/{idEncadrant}")
    public List<SuiviEtapeResponseDto> getByEncadrant(@PathVariable("idEncadrant") Integer idEncadrant) {
        return repo.findByStageEncadrantId(idEncadrant)
                .stream()
                .map(SuiviEtapeResponseDto::new)
                .collect(Collectors.toList());
    }




}

package com.servicecatalog.controller;

import com.servicecatalog.dto.ServiceCreateDto;
import com.servicecatalog.dto.ServiceDto;
import com.servicecatalog.service.ServiceCatalogService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/services")
@RequiredArgsConstructor
public class ServiceController {

    private final ServiceCatalogService serviceCatalogService;

    @GetMapping
    public ResponseEntity<List<ServiceDto>> getAll(
            @RequestParam(required = false) Long category,
            @RequestParam(required = false) Long owner,
            @RequestParam(required = false) String search
    ) {
        return ResponseEntity.ok(serviceCatalogService.findAll(category, owner, search));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ServiceDto> getById(@PathVariable Long id) {
        return serviceCatalogService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<ServiceDto> create(
            @Valid @RequestBody ServiceCreateDto dto,
            Principal principal
    ) {
        return ResponseEntity.ok(serviceCatalogService.create(dto, principal.getName()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ServiceDto> update(
            @PathVariable Long id,
            @Valid @RequestBody ServiceCreateDto dto
    ) {
        return serviceCatalogService.update(id, dto)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        if (serviceCatalogService.delete(id)) {
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}

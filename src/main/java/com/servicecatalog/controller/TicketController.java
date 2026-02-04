package com.servicecatalog.controller;

import com.servicecatalog.dto.TicketCreateDto;
import com.servicecatalog.dto.TicketDto;
import com.servicecatalog.dto.TicketStatusUpdateDto;
import com.servicecatalog.service.TicketService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
public class TicketController {

    private final TicketService ticketService;

    @GetMapping
    public ResponseEntity<List<TicketDto>> getAll() {
        return ResponseEntity.ok(ticketService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TicketDto> getById(@PathVariable Long id) {
        return ticketService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/service/{serviceId}")
    public ResponseEntity<List<TicketDto>> getByServiceId(@PathVariable Long serviceId) {
        return ResponseEntity.ok(ticketService.findByServiceId(serviceId));
    }

    @PostMapping
    public ResponseEntity<TicketDto> create(
            @Valid @RequestBody TicketCreateDto dto,
            Principal principal
    ) {
        return ResponseEntity.ok(ticketService.create(dto, principal.getName()));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<TicketDto> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody TicketStatusUpdateDto dto
    ) {
        return ticketService.updateStatus(id, dto.getStatus())
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}

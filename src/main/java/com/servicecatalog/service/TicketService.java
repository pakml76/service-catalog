package com.servicecatalog.service;

import com.servicecatalog.dto.TicketCreateDto;
import com.servicecatalog.dto.TicketDto;
import com.servicecatalog.model.Ticket;
import com.servicecatalog.model.User;
import com.servicecatalog.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TicketService {

    private final TicketRepository ticketRepository;
    private final UserService userService;
    private final ServiceCatalogService serviceCatalogService;

    public List<TicketDto> findAll() {
        return ticketRepository.findAll().stream()
                .map(TicketDto::fromEntity)
                .collect(Collectors.toList());
    }

    public Optional<TicketDto> findById(Long id) {
        return ticketRepository.findById(id)
                .map(TicketDto::fromEntity);
    }

    public List<TicketDto> findByServiceId(Long serviceId) {
        return ticketRepository.findByServiceId(serviceId).stream()
                .map(TicketDto::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional
    public TicketDto create(TicketCreateDto dto, String username) {
        User author = userService.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));

        com.servicecatalog.model.Service service = serviceCatalogService.findEntityById(dto.getServiceId())
                .orElseThrow(() -> new RuntimeException("Service not found: " + dto.getServiceId()));

        Ticket ticket = new Ticket();
        ticket.setTitle(dto.getTitle());
        ticket.setDescription(dto.getDescription());
        ticket.setService(service);
        ticket.setAuthor(author);
        ticket.setStatus(Ticket.Status.NEW);

        return TicketDto.fromEntity(ticketRepository.save(ticket));
    }

    @Transactional
    public Optional<TicketDto> updateStatus(Long id, String statusStr) {
        return ticketRepository.findById(id)
                .map(ticket -> {
                    Ticket.Status newStatus = Ticket.Status.valueOf(statusStr.toUpperCase());
                    ticket.setStatus(newStatus);

                    if (newStatus == Ticket.Status.RESOLVED || newStatus == Ticket.Status.CLOSED) {
                        ticket.setResolvedAt(LocalDateTime.now());
                    }

                    return TicketDto.fromEntity(ticketRepository.save(ticket));
                });
    }
}

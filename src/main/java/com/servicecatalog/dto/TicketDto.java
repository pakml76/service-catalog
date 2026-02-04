package com.servicecatalog.dto;

import com.servicecatalog.model.Ticket;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TicketDto {
    private Long id;
    private String title;
    private String description;
    private Long serviceId;
    private String serviceName;
    private Long authorId;
    private String authorName;
    private String status;
    private LocalDateTime createdAt;
    private LocalDateTime resolvedAt;

    public static TicketDto fromEntity(Ticket ticket) {
        TicketDto dto = new TicketDto();
        dto.setId(ticket.getId());
        dto.setTitle(ticket.getTitle());
        dto.setDescription(ticket.getDescription());
        dto.setServiceId(ticket.getService().getId());
        dto.setServiceName(ticket.getService().getName());
        dto.setAuthorId(ticket.getAuthor().getId());
        dto.setAuthorName(ticket.getAuthor().getFullName());
        dto.setStatus(ticket.getStatus().name());
        dto.setCreatedAt(ticket.getCreatedAt());
        dto.setResolvedAt(ticket.getResolvedAt());
        return dto;
    }
}

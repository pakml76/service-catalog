package com.servicecatalog.dto;

import com.servicecatalog.model.Service;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ServiceDto {
    private Long id;
    private String name;
    private String description;
    private Long ownerId;
    private String ownerName;
    private Long categoryId;
    private String categoryName;
    private String supportEmail;
    private String supportPhone;
    private String supportSlack;
    private Integer slaReactionMinutes;
    private Integer slaResolutionMinutes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static ServiceDto fromEntity(Service service) {
        ServiceDto dto = new ServiceDto();
        dto.setId(service.getId());
        dto.setName(service.getName());
        dto.setDescription(service.getDescription());
        dto.setOwnerId(service.getOwner().getId());
        dto.setOwnerName(service.getOwner().getFullName());
        dto.setCategoryId(service.getCategory().getId());
        dto.setCategoryName(service.getCategory().getName());
        dto.setSupportEmail(service.getSupportEmail());
        dto.setSupportPhone(service.getSupportPhone());
        dto.setSupportSlack(service.getSupportSlack());
        dto.setSlaReactionMinutes(service.getSlaReactionMinutes());
        dto.setSlaResolutionMinutes(service.getSlaResolutionMinutes());
        dto.setCreatedAt(service.getCreatedAt());
        dto.setUpdatedAt(service.getUpdatedAt());
        return dto;
    }
}

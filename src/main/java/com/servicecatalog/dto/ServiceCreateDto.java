package com.servicecatalog.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ServiceCreateDto {

    @NotBlank(message = "Name is required")
    private String name;

    private String description;

    @NotNull(message = "Category ID is required")
    private Long categoryId;

    private String supportEmail;
    private String supportPhone;
    private String supportSlack;
    private Integer slaReactionMinutes;
    private Integer slaResolutionMinutes;
}

package com.servicecatalog.service;

import com.servicecatalog.dto.ServiceCreateDto;
import com.servicecatalog.dto.ServiceDto;
import com.servicecatalog.model.Category;
import com.servicecatalog.model.User;
import com.servicecatalog.repository.ServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ServiceCatalogService {

    private final ServiceRepository serviceRepository;
    private final UserService userService;
    private final CategoryService categoryService;

    public List<ServiceDto> findAll(Long categoryId, Long ownerId, String search) {
        return serviceRepository.findWithFilters(categoryId, ownerId, search).stream()
                .map(ServiceDto::fromEntity)
                .collect(Collectors.toList());
    }

    public Optional<ServiceDto> findById(Long id) {
        return serviceRepository.findById(id)
                .map(ServiceDto::fromEntity);
    }

    @Transactional
    public ServiceDto create(ServiceCreateDto dto, String username) {
        User owner = userService.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));

        Category category = categoryService.findEntityById(dto.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found: " + dto.getCategoryId()));

        com.servicecatalog.model.Service service = new com.servicecatalog.model.Service();
        service.setName(dto.getName());
        service.setDescription(dto.getDescription());
        service.setOwner(owner);
        service.setCategory(category);
        service.setSupportEmail(dto.getSupportEmail());
        service.setSupportPhone(dto.getSupportPhone());
        service.setSupportSlack(dto.getSupportSlack());
        service.setSlaReactionMinutes(dto.getSlaReactionMinutes());
        service.setSlaResolutionMinutes(dto.getSlaResolutionMinutes());

        return ServiceDto.fromEntity(serviceRepository.save(service));
    }

    @Transactional
    public Optional<ServiceDto> update(Long id, ServiceCreateDto dto) {
        return serviceRepository.findById(id)
                .map(service -> {
                    Category category = categoryService.findEntityById(dto.getCategoryId())
                            .orElseThrow(() -> new RuntimeException("Category not found: " + dto.getCategoryId()));

                    service.setName(dto.getName());
                    service.setDescription(dto.getDescription());
                    service.setCategory(category);
                    service.setSupportEmail(dto.getSupportEmail());
                    service.setSupportPhone(dto.getSupportPhone());
                    service.setSupportSlack(dto.getSupportSlack());
                    service.setSlaReactionMinutes(dto.getSlaReactionMinutes());
                    service.setSlaResolutionMinutes(dto.getSlaResolutionMinutes());

                    return ServiceDto.fromEntity(serviceRepository.save(service));
                });
    }

    @Transactional
    public boolean delete(Long id) {
        if (serviceRepository.existsById(id)) {
            serviceRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public Optional<com.servicecatalog.model.Service> findEntityById(Long id) {
        return serviceRepository.findById(id);
    }
}

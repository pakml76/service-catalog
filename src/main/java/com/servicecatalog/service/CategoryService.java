package com.servicecatalog.service;

import com.servicecatalog.dto.CategoryCreateDto;
import com.servicecatalog.dto.CategoryDto;
import com.servicecatalog.model.Category;
import com.servicecatalog.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public List<CategoryDto> findAll() {
        return categoryRepository.findAll().stream()
                .map(CategoryDto::fromEntity)
                .collect(Collectors.toList());
    }

    public Optional<CategoryDto> findById(Long id) {
        return categoryRepository.findById(id)
                .map(CategoryDto::fromEntity);
    }

    @Transactional
    public CategoryDto create(CategoryCreateDto dto) {
        Category category = new Category();
        category.setName(dto.getName());
        category.setDescription(dto.getDescription());
        return CategoryDto.fromEntity(categoryRepository.save(category));
    }

    public Optional<Category> findEntityById(Long id) {
        return categoryRepository.findById(id);
    }
}

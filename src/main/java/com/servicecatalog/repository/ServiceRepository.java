package com.servicecatalog.repository;

import com.servicecatalog.model.Service;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ServiceRepository extends JpaRepository<Service, Long> {

    List<Service> findByCategoryId(Long categoryId);

    List<Service> findByOwnerId(Long ownerId);

    @Query("SELECT s FROM Service s WHERE " +
           "(:categoryId IS NULL OR s.category.id = :categoryId) AND " +
           "(:ownerId IS NULL OR s.owner.id = :ownerId) AND " +
           "(:search IS NULL OR LOWER(s.name) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(s.description) LIKE LOWER(CONCAT('%', :search, '%')))")
    List<Service> findWithFilters(
            @Param("categoryId") Long categoryId,
            @Param("ownerId") Long ownerId,
            @Param("search") String search
    );
}

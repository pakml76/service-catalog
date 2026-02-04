package com.servicecatalog.repository;

import com.servicecatalog.model.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TicketRepository extends JpaRepository<Ticket, Long> {

    List<Ticket> findByServiceId(Long serviceId);

    List<Ticket> findByAuthorId(Long authorId);

    List<Ticket> findByStatus(Ticket.Status status);

    @Query("SELECT t FROM Ticket t WHERE t.createdAt BETWEEN :from AND :to")
    List<Ticket> findByDateRange(
            @Param("from") LocalDateTime from,
            @Param("to") LocalDateTime to
    );

    @Query("SELECT t FROM Ticket t WHERE t.service.id = :serviceId AND t.createdAt BETWEEN :from AND :to")
    List<Ticket> findByServiceIdAndDateRange(
            @Param("serviceId") Long serviceId,
            @Param("from") LocalDateTime from,
            @Param("to") LocalDateTime to
    );

    @Query("SELECT t.service.id, t.service.name, COUNT(t) FROM Ticket t " +
           "WHERE t.createdAt BETWEEN :from AND :to " +
           "GROUP BY t.service.id, t.service.name")
    List<Object[]> countByServiceInDateRange(
            @Param("from") LocalDateTime from,
            @Param("to") LocalDateTime to
    );
}

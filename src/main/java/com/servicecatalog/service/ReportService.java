package com.servicecatalog.service;

import com.servicecatalog.dto.ReportDto;
import com.servicecatalog.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final TicketRepository ticketRepository;

    public ReportDto getTicketsByServiceReport(String fromStr, String toStr) {
        LocalDateTime from = LocalDate.parse(fromStr, DateTimeFormatter.ISO_DATE).atStartOfDay();
        LocalDateTime to = LocalDate.parse(toStr, DateTimeFormatter.ISO_DATE).plusDays(1).atStartOfDay();

        List<Object[]> results = ticketRepository.countByServiceInDateRange(from, to);

        List<ReportDto.ServiceTicketCount> ticketsByService = results.stream()
                .map(row -> new ReportDto.ServiceTicketCount(
                        (Long) row[0],
                        (String) row[1],
                        (Long) row[2]
                ))
                .collect(Collectors.toList());

        long totalTickets = ticketsByService.stream()
                .mapToLong(ReportDto.ServiceTicketCount::getTicketCount)
                .sum();

        return new ReportDto(fromStr, toStr, totalTickets, ticketsByService);
    }
}

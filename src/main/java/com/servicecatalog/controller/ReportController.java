package com.servicecatalog.controller;

import com.servicecatalog.dto.ReportDto;
import com.servicecatalog.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/tickets-by-service")
    public ResponseEntity<ReportDto> getTicketsByServiceReport(
            @RequestParam String from,
            @RequestParam String to
    ) {
        return ResponseEntity.ok(reportService.getTicketsByServiceReport(from, to));
    }
}

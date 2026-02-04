package com.servicecatalog.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReportDto {
    private String from;
    private String to;
    private long totalTickets;
    private List<ServiceTicketCount> ticketsByService;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ServiceTicketCount {
        private Long serviceId;
        private String serviceName;
        private Long ticketCount;
    }
}

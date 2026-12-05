package org.hybernate.healthapp.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record VitalSignDto(
    Integer vid,
    Integer s_bp,
    Integer d_bp,
    Integer pulse,
    BigDecimal temp,
    Integer spo2,
    Integer resp_rate,
    Integer glucose,
    LocalDateTime recordedAt,
    Integer patientId
) { }

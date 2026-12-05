package org.hybernate.healthapp.dto;

public record PatientResponseDto(
        Integer pid,
        String pname,
        Integer p_age,
        String gender
) { }

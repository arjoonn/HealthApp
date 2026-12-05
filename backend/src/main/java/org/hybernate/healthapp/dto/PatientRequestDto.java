package org.hybernate.healthapp.dto;

import jakarta.validation.constraints.*;

import java.time.LocalDateTime;

public record PatientRequestDto(
        Integer pid,
        @NotBlank(message = "name can't be empty")
        String pname,

        @NotNull(message = "Age cannot be null")
        @Min(value = 18,message = "age must be above 18")
        @Positive
        Integer p_age,

        String gender,

        @Email(message = "Please provide a valid email address")
        @NotNull
        String email,

        @PastOrPresent(message = "Enter a valid date")
        LocalDateTime date
) { }

package org.hybernate.healthapp.service;

import org.hybernate.healthapp.dto.PatientRequestDto;
import org.hybernate.healthapp.dto.PatientResponseDto;

public interface PatientService {
    public PatientResponseDto createPatient(PatientRequestDto patientRequestDto);

    public PatientResponseDto getPatient(Integer pid);

    public PatientResponseDto updatePatient(Integer pid, PatientRequestDto patientRequestDto);
}

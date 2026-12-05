package org.hybernate.healthapp.mapper;

import org.hybernate.healthapp.dto.PatientRequestDto;
import org.hybernate.healthapp.dto.PatientResponseDto;
import org.hybernate.healthapp.entity.Patient;
import org.springframework.stereotype.Component;

@Component
public class PatientMapper {

    public static Patient toEntity(PatientRequestDto patientRequestDto){
        Patient patient = new Patient();

        patient.setPid(patientRequestDto.pid());
        patient.setPname(patientRequestDto.pname());
        patient.setP_age(patientRequestDto.p_age());
        patient.setGender(patientRequestDto.gender());
        patient.setEmail(patientRequestDto.email());
        patient.setDate(patientRequestDto.date());

        return patient;
    }

    public static PatientResponseDto toDto(Patient patient){
        return new PatientResponseDto(patient.getPid(),
                patient.getPname(),
                patient.getP_age(),
                patient.getGender());
    }
}

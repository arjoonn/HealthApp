package org.hybernate.healthapp.service.impl;

import jakarta.persistence.EntityNotFoundException;
import org.hybernate.healthapp.dto.PatientRequestDto;
import org.hybernate.healthapp.dto.PatientResponseDto;
import org.hybernate.healthapp.entity.Patient;
import org.hybernate.healthapp.mapper.PatientMapper;
import org.hybernate.healthapp.repository.PatientRepo;
import org.hybernate.healthapp.service.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class PatientServiceImpl implements PatientService {
    @Autowired
    PatientRepo patientRepo;

    @Override
    public PatientResponseDto createPatient(PatientRequestDto patientRequestDto) {
        Optional<Patient> existing = patientRepo.findByEmail(patientRequestDto.email());
        if(existing.isPresent()){
            return PatientMapper.toDto(existing.get());
        }
        Patient patient = PatientMapper.toEntity(patientRequestDto);
        Patient savePatient = patientRepo.save(patient);

        return PatientMapper.toDto(savePatient);
    }

    @Override
    public PatientResponseDto getPatient(Integer pid) {
        Patient patient = patientRepo.findById(pid)
                .orElseThrow(()->new EntityNotFoundException("unable to load information"));

        return PatientMapper.toDto(patient);
    }

    @Override
    public PatientResponseDto updatePatient(Integer pid,PatientRequestDto patientRequestDto) {
        Patient patient = patientRepo.findById(pid).orElse(null);

        patient.setPname(patientRequestDto.pname());
        patient.setP_age(patientRequestDto.p_age());
        patient.setGender(patientRequestDto.gender());
        patient.setEmail(patientRequestDto.email());

        Patient updated = patientRepo.save(patient);
        return PatientMapper.toDto(updated);
    }
}

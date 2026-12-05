package org.hybernate.healthapp.controller;

import org.hybernate.healthapp.dto.PatientRequestDto;
import org.hybernate.healthapp.dto.PatientResponseDto;
import org.hybernate.healthapp.entity.Patient;
import org.hybernate.healthapp.service.PatientService;
import org.hybernate.healthapp.service.VitalSignService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/patient")
public class PatientController {

    @Autowired
    PatientService patientService;

    @Autowired
    VitalSignService vitalSignService;

    @PostMapping("/create_patient")
    public ResponseEntity<PatientResponseDto> createUser(@RequestBody PatientRequestDto patientRequestDto){
        try {
            PatientResponseDto responseDto = patientService.createPatient(patientRequestDto);
            return  ResponseEntity.status(HttpStatus.CREATED).body(responseDto);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @GetMapping("/patient_details/{pid}")
    public ResponseEntity<PatientResponseDto> getPatient(@PathVariable Integer pid){
        PatientResponseDto patientResponseDto = patientService.getPatient(pid);
        return ResponseEntity.status(HttpStatus.OK).body(patientResponseDto);
    }

    @PutMapping("/update/{pid}")
    public ResponseEntity<PatientResponseDto> updatePatient(@PathVariable Integer pid,@RequestBody PatientRequestDto patientRequestDto){
        try{
            PatientResponseDto patientResponseDto = patientService.updatePatient(pid, patientRequestDto);
            return ResponseEntity.status(HttpStatus.OK).body(patientResponseDto);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

}

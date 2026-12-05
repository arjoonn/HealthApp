package org.hybernate.healthapp.repository;

import org.hybernate.healthapp.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PatientRepo extends JpaRepository<Patient, Integer> {
    Optional<Patient> findByEmail(String email);
}

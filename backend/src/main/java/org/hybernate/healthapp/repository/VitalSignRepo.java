package org.hybernate.healthapp.repository;

import org.hybernate.healthapp.entity.VitalSign;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface VitalSignRepo extends JpaRepository<VitalSign, Integer> {
    List<VitalSign> findByPatientPidOrderByRecordedAt(Integer patientId);
}

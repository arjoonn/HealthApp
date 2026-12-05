package org.hybernate.healthapp.service;

import org.hybernate.healthapp.dto.VitalSignDto;

import java.util.List;

public interface VitalSignService {
    public VitalSignDto createVitalSign(VitalSignDto vitalSignDto);

    public List<VitalSignDto> getVitalSignById(Integer patientId);

    public VitalSignDto updateVitalSign(Integer vid,VitalSignDto vitalSignDto);
}

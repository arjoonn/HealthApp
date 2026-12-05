package org.hybernate.healthapp.service.impl;

import jakarta.persistence.EntityNotFoundException;
import org.hybernate.healthapp.dto.VitalSignDto;
import org.hybernate.healthapp.entity.Patient;
import org.hybernate.healthapp.entity.VitalSign;
import org.hybernate.healthapp.mapper.VitalSignMapper;
import org.hybernate.healthapp.repository.PatientRepo;
import org.hybernate.healthapp.repository.VitalSignRepo;
import org.hybernate.healthapp.service.VitalSignService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class VitalSignServiceImpl implements VitalSignService {

    @Autowired
    private PatientRepo patientRepo;

    @Autowired
    private VitalSignRepo vitalSignRepo;

    @Autowired
    VitalSignMapper vitalSignMapper;

    @Override
    public VitalSignDto createVitalSign(VitalSignDto vitalSignDto) {
        Patient patient = patientRepo.findById(vitalSignDto.patientId())
                .orElseThrow(()->new EntityNotFoundException("patient not exist"));

        VitalSign vitalSign = vitalSignMapper.toEntity(vitalSignDto,patient);
        vitalSignRepo.save(vitalSign);
        return vitalSignMapper.toDto(vitalSign);
    }

    @Override
    @Transactional(readOnly = true)
    public List<VitalSignDto> getVitalSignById(Integer patientId){
        return vitalSignRepo.findByPatientPidOrderByRecordedAt(patientId)
                .stream()
                .map(vitalSignMapper::toDto)
                .toList();
    }

    @Override
    public VitalSignDto updateVitalSign(Integer vid,VitalSignDto vitalSignDto) {
        VitalSign existing = vitalSignRepo.findById(vid)
                .orElseThrow(()->new EntityNotFoundException("Record not exist"));

        existing.setS_bp(vitalSignDto.s_bp());
        existing.setD_bp(vitalSignDto.d_bp());
        existing.setPulse(vitalSignDto.pulse());
        existing.setTemp(vitalSignDto.temp());
        existing.setSpo2(vitalSignDto.spo2());
        existing.setResp_rate(vitalSignDto.resp_rate());
        existing.setGlucose(vitalSignDto.glucose());

        VitalSign updated = vitalSignRepo.save(existing);

        return vitalSignMapper.toDto(updated);
    }


}

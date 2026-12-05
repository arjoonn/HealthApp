package org.hybernate.healthapp.mapper;

import org.hybernate.healthapp.dto.VitalSignDto;
import org.hybernate.healthapp.entity.Patient;
import org.hybernate.healthapp.entity.VitalSign;
import org.springframework.stereotype.Component;

@Component
public class VitalSignMapper {
    public VitalSign toEntity(VitalSignDto vitalSignDto, Patient patient){
        VitalSign vitalSign = new VitalSign();

        vitalSign.setPatient(patient);
        vitalSign.setVid(vitalSignDto.vid());
        vitalSign.setS_bp(vitalSignDto.s_bp());
        vitalSign.setD_bp(vitalSignDto.d_bp());
        vitalSign.setPulse(vitalSignDto.pulse());
        vitalSign.setTemp(vitalSignDto.temp());
        vitalSign.setSpo2(vitalSignDto.spo2());
        vitalSign.setResp_rate(vitalSignDto.resp_rate());
        vitalSign.setGlucose(vitalSignDto.glucose());
        vitalSign.setRecordedAt(vitalSignDto.recordedAt());

        return vitalSign;
    }

    public VitalSignDto toDto(VitalSign vitalSign){
        return new VitalSignDto(vitalSign.getVid(),
                vitalSign.getS_bp(),
                vitalSign.getD_bp(),
                vitalSign.getPulse(),
                vitalSign.getTemp(),
                vitalSign.getSpo2(),
                vitalSign.getResp_rate(),
                vitalSign.getGlucose(),
                vitalSign.getRecordedAt(),
                vitalSign.getPatient().getPid());
    }

}

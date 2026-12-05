package org.hybernate.healthapp.controller;

import org.hybernate.healthapp.dto.VitalSignDto;
import org.hybernate.healthapp.service.VitalSignService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/vitalsign")
public class VitalSignController {
    @Autowired
    VitalSignService vitalSignService;

    @PostMapping("/create_vital_sign")
    public ResponseEntity<VitalSignDto> createVitalSign(@RequestBody VitalSignDto vitalSignDto){
        try {
            VitalSignDto vitalSignDto1  = vitalSignService.createVitalSign(vitalSignDto);
            return  ResponseEntity.status(HttpStatus.CREATED).body(vitalSignDto1);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @GetMapping("/patient/{pid}")
    public ResponseEntity<List<VitalSignDto>> getPatientvitalSign(@PathVariable Integer pid){
        List<VitalSignDto> vitalSignDto = vitalSignService.getVitalSignById(pid);
        return ResponseEntity.ok(vitalSignDto);
    }

    @PutMapping("/update_vital_sign/{vid}")
    public ResponseEntity<VitalSignDto> updateVitalSign(@PathVariable Integer vid, @RequestBody VitalSignDto vitalSignDto){
        try {
            VitalSignDto vitalSignDto1 = vitalSignService.updateVitalSign(vid,vitalSignDto);
            return ResponseEntity.status(HttpStatus.OK).body(vitalSignDto1);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }
}

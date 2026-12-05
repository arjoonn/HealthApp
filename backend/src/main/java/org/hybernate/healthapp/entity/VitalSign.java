package org.hybernate.healthapp.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.PastOrPresent;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Table(name = "patient_vital_sign")
public class VitalSign {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer vid;

    @Column(name = "systolic_blood_pressure")
    private Integer s_bp;

    @Column(name = "diastolic_blood_pressure")
    private Integer d_bp;

    @Column(name = "pulse_rate")
    private Integer pulse;

    @Column(name = "body_temperature")
    private BigDecimal temp;

    @Column(name = "SPO2_level")
    private Integer spo2;

    @Column(name = "respiratory_rate")
    private Integer resp_rate;

    @Column(name = "blood_glucose")
    private Integer glucose;

    @PastOrPresent
    private LocalDateTime recordedAt;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "patient_id")
    private Patient patient;

}

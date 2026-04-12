# Electrical Errors Documentation

This document describes all possible electrical errors that can appear in the simulation, their causes, and solutions.

## Error Types Overview

The system validates electrical installations based on Romanian norms (I7-2011, PE 116-94, NP 061-2002) and can detect the following error types:

---

## 1. SHORT_CIRCUIT 🔴 CRITICAL

**Description:** Direct connection between phase and neutral or between phases.

**When it appears:**
- Multiple power sources connected directly together
- Phase and neutral connected without a load between them
- Damaged wire insulation causing L-N contact
- Wrong wiring in junction boxes

**Affected Components:** All electrical components

**Solutions:**
- Disconnect power IMMEDIATELY
- Visually inspect all connections
- Use megohmmeter to test insulation
- Replace damaged conductors
- Never connect L and N directly
- Use transfer switch (ATS) for multiple sources

**Warning:** ⚠️ Fire hazard! Only work with power disconnected.

---

## 2. OVERLOAD / OVERCURRENT 🟠 WARNING/CRITICAL

**Description:** Current exceeds the rated value of the protection device.

**When it appears:**
- Too many consumers on one circuit
- Defective appliance drawing excess current
- Undersized protection device
- Partial short circuit

**Affected Components:** MCB, MCCB, RCBO, Fuse

**Solutions:**
- Disconnect some loads from the circuit
- Check each appliance individually
- Size protection device correctly
- Verify wire cross-section capacity
- Don't replace with higher rating without verification

**Warning:** ⚠️ Risk of overheating and fire!

---

## 3. PHASE_LOSS 🔴 CRITICAL

**Description:** Three-phase motor powered with missing phase(s).

**When it appears:**
- Blown fuse on one phase
- Defective contactor contact
- Loose connection
- Broken conductor

**Affected Components:** Motor (3-phase)

**Solutions:**
- STOP the motor IMMEDIATELY
- Check all fuses for each phase
- Test contactor contacts
- Verify conductor continuity
- Motor can burn in 2-3 minutes!

**Warning:** ⚠️ Motor will be destroyed in minutes!

---

## 4. MISSING_NEUTRAL 🟡 WARNING

**Description:** Neutral conductor not connected.

**When it appears:**
- Forgotten or loose connection
- Broken conductor
- Defective terminal

**Affected Components:** Lamps, RCBO, MCB, Contactor, Socket

**Solutions:**
- Check neutral conductor continuity
- Tighten all neutral connections
- Trace neutral path from source to load

**Warning:** ⚠️ Unstable voltage can damage appliances!

---

## 5. MISSING_GROUND / MISSING_PE 🔴 CRITICAL

**Description:** Protective Earth (PE) conductor not connected.

**When it appears:**
- Old installation without grounding
- Forgotten connection
- Non-existent ground rod
- Socket without earth contact

**Affected Components:** Motor, Socket, Contactor, MCB

**Solutions:**
- Install green-yellow PE conductor
- Connect to grounding bar
- Check ground resistance (< 10Ω)
- Use sockets with protective contact
- Mandatory per PE 116-94

**Warning:** ⚠️ Electrocution risk! Don't use appliances without grounding.

---

## 6. INVALID_CONNECTION 🟠 WARNING/CRITICAL

**Description:** Incorrect electrical connection.

**When it appears:**
- AC source connected to DC load without rectifier
- DC source connected to AC load without inverter
- Phase connected to neutral terminal
- Load connected in series instead of parallel
- Incompatible voltage levels

**Affected Components:** All components

**Solutions:**
- Use rectifier for AC → DC conversion
- Use inverter for DC → AC conversion
- Connect each load in parallel to source
- Use junction box for distribution
- Verify voltage compatibility

---

## 7. PHASE_MISMATCH 🔴 CRITICAL

**Description:** Incorrect phase configuration.

**When it appears:**
- 3-phase source connected to single-phase load directly
- Single-phase device with multiple phases
- Wrong phase sequencing

**Affected Components:** MCB, RCBO, Motor, Lamp

**Solutions:**
- Use single phase (L1, L2, or L3) + N for single-phase loads
- Use transformer for 3-phase to 1-phase conversion
- Verify load voltage rating
- Check electrical schematic

---

## 8. EARTH_LEAKAGE 🔴 CRITICAL

**Description:** RCD detects differential current (leakage to earth).

**When it appears:**
- Damaged insulation
- Moisture in appliances
- Defective consumer
- Incorrect N-PE connection

**Affected Components:** RCD, RCBO

**Solutions:**
- Disconnect loads one by one
- Identify defective appliance
- Test insulation with megohmmeter
- Dry the installation
- Test RCD with TEST button

**Warning:** ⚠️ Electrocution danger! Verify before touching.

---

## 9. NO_POWER 🟡 WARNING

**Description:** Component not receiving power when it should.

**When it appears:**
- Upstream protection tripped
- Fuse blown
- Contactor not energized
- Main switch off

**Affected Components:** Motor, Lamp, Contactor, VFD

**Solutions:**
- Check upstream power supply
- Verify protection devices
- Check contactor and protections
- Verify voltage at component terminals

---

## 10. MISSING_RCD 🔴 CRITICAL

**Description:** Required RCD protection not present.

**When it appears:**
- Socket in bathroom without RCD
- Outdoor socket without RCD
- Kitchen appliances without RCD

**Affected Components:** System-level check

**Solutions:**
- Install RCD with 30mA sensitivity
- Use RCBO instead of MCB
- Mandatory per I7-2011 Art. 4.4.1
- Protect against leakage current

---

## 11. WIRE_OVERSIZED_PROTECTION 🔴 CRITICAL

**Description:** Wire cross-section too small for protection rating.

**When it appears:**
- 1.5mm² wire with >10A breaker
- 2.5mm² wire with >16A breaker
- Undersized conductors

**Affected Components:** MCB, MCCB, Fuse

**Solutions:**
- Use 1.5mm² min for lighting (10A)
- Use 2.5mm² min for sockets (16A)
- Use 4mm² min for large appliances (25A)
- Follow I7-2011 Table 4.3

---

## 12. OVERLOAD_TRIP 🔴 CRITICAL

**Description:** Protection device tripped due to overload.

**When it appears:**
- Current > 1.5x rated current
- Sustained overload condition
- Thermal trip activated

**Affected Components:** MCB, MCCB, Thermal Relay

**Solutions:**
- Disconnect loads immediately
- Identify overload cause
- Reset protection after fixing
- Check conductor insulation

---

## 13. OVER_VOLTAGE / UNDER_VOLTAGE 🟠 WARNING

**Description:** Voltage incompatible with device rating.

**When it appears:**
- Wrong voltage source connected
- Voltage exceeds tolerance (>10%)
- Transformer needed but not present

**Affected Components:** All powered devices

**Solutions:**
- Use transformer for voltage conversion
- Verify device voltage rating
- Choose compatible voltage source

---

## 14. ARC_FAULT 🔴 CRITICAL

**Description:** Arc fault detection (future implementation).

**When it appears:**
- Loose connections
- Damaged conductors
- Switching under load

**Affected Components:** AFDD (Arc Fault Detection Device)

---

## 15. OVER_TEMPERATURE 🟠 WARNING

**Description:** Component overheating.

**When it appears:**
- Wire current exceeds capacity
- Poor connections
- High ambient temperature
- Enclosed panel without ventilation

**Affected Components:** Wire, Thermal Relay, Any component

**Solutions:**
- Reduce current load
- Check connections
- Improve ventilation
- Use larger wire cross-section

---

## Error Severity Levels

### 🔴 CRITICAL
Immediate action required. Danger of:
- Electric shock
- Fire
- Equipment destruction
- System failure

**Action:** Stop simulation and fix immediately!

### 🟠 WARNING
Should be fixed soon. Risk of:
- Future failures
- Reduced efficiency
- Premature wear

**Action:** Plan to fix as soon as possible.

### 🟡 INFO
Informational notices. No immediate danger but:
- Suboptimal configuration
- Best practice violations
- Recommendations

**Action:** Review and improve when convenient.

---

## Wire Cross-Section Requirements (I7-2011 Table 4.3)

| Cross-Section | Max Current (Copper) | Typical Use        |
|---------------|----------------------|--------------------|
| 0.5 mm²       | 8A                   | Signal only        |
| 0.75 mm²      | 10A                  | Control circuits   |
| 1.0 mm²       | 13A                  | Control circuits   |
| 1.5 mm²       | 13.5A                | Lighting (min)     |
| 2.5 mm²       | 18A                  | Sockets (min)      |
| 4.0 mm²       | 24A                  | Large appliances   |
| 6.0 mm²       | 31A                  | Ovens              |
| 10 mm²        | 42A                  | Distribution       |
| 16 mm²        | 54A                  | Main supply        |

---

## Circuit Type Requirements

### Lighting Circuits
- Min wire: 1.5mm²
- Max breaker: 10A
- Max devices: 12-15 points

### Socket Circuits
- Min wire: 2.5mm²
- Max breaker: 16A
- Max sockets: 8-10 per circuit

### Large Appliances
- Min wire: 4mm² (depends on power)
- Dedicated breaker per appliance
- Individual circuits required

---

## RCD Requirements (I7-2011 Art. 4.4)

### 30mA RCD Required For:
- Bathrooms
- Showers
- Swimming pools
- Outdoor installations
- Gardens
- Basements
- Kitchen appliances

### RCD Types:
- **Type AC:** AC only (basic)
- **Type A:** AC + pulsating DC (recommended)
- **Type F:** All types + frequencies
- **Type B:** All + smooth DC (industrial)

---

## Common Error Scenarios in Test Schemas

### Scenario 1: Basic Motor Circuit
**Expected Errors:** None if properly connected
**Possible Issues:**
- Missing PE connection → MISSING_GROUND
- Wrong wire size → WIRE_OVERSIZED_PROTECTION
- Overloaded MCB → OVERCURRENT

### Scenario 2: RCD Protection Circuit
**Expected Errors:** None if properly configured
**Possible Issues:**
- Wrong RCD type for load → INVALID_CONNECTION
- Missing PE downstream → MISSING_GROUND
- Excessive leakage → EARTH_LEAKAGE

### Scenario 3: Timer Control Circuit
**Expected Errors:** None (control circuit, low current)
**Possible Issues:**
- Coil voltage mismatch → OVER_VOLTAGE
- Missing connections → NO_POWER

### Scenario 4: Error Circuit (Intentional)
**Expected Errors:**
- Tripped MCB → OVERLOAD_TRIP, OVERCURRENT
- Blown Fuse → SHORT_CIRCUIT
- Overheating wire → OVER_TEMPERATURE
- Motor without power → NO_POWER

### Scenario 5: VFD Control Circuit
**Expected Errors:** None if properly configured
**Possible Issues:**
- Wrong RCD type → INVALID_CONNECTION (VFDs need Type B)
- Motor overload → OVERCURRENT
- Harmonic distortion → future implementation

---

## Troubleshooting Flowchart

```
Error Detected
    ↓
Is it CRITICAL?
    ├─ YES → Stop simulation immediately
    │         ↓
    │      Read error details
    │         ↓
    │      Apply solutions
    │         ↓
    │      Fix the issue
    │         ↓
    │      Reset component
    │         ↓
    └─ NO  → Continue with warning
              ↓
           Plan fix
              ↓
           Schedule maintenance
```

---

## Romanian Norm References

- **I7-2011:** Normativ pentru proiectarea instalațiilor electrice
- **PE 116-94:** Normativ de protecție împotriva electrocutării
- **NP 061-2002:** Normativ pentru iluminatul clădirilor
- **IEC 60364:** International standard for electrical installations
- **IEC 60947-4-1:** Contactors and motor-starters

---

## Tips for Avoiding Errors

1. **Always connect PE** - Ground every component that requires it
2. **Match wire sizes** - Use I7-2011 Table 4.3 for proper sizing
3. **Use RCD protection** - 30mA for personal protection
4. **Separate circuits** - Don't mix lighting and socket circuits
5. **Check voltages** - Ensure source and load compatibility
6. **Proper connections** - Phase to L, Neutral to N, Earth to PE
7. **Don't overload** - Keep below 80% of breaker rating
8. **Test regularly** - Use RCD TEST button
9. **Label everything** - Clear identification helps troubleshooting
10. **Follow norms** - Always comply with I7-2011 and PE 116-94

---

## Future Enhancements

- [ ] Arc fault detection (AFDD)
- [ ] Power quality analysis (harmonics)
- [ ] Thermal imaging simulation
- [ ] Automatic error correction suggestions
- [ ] Real-time wire temperature monitoring
- [ ] Energy consumption tracking
- [ ] Compliance report generation
- [ ] Export to PDF/Excel
- [ ] Multi-language error messages
- [ ] Audio alerts for critical errors

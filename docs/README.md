# 📚 Electrical Learner Documentation

## 📖 Complete Documentation Index

### 🔴 Error Documentation

1. **[ELECTRICAL_ERRORS.md](./ELECTRICAL_ERRORS.md)** - Complete error reference guide
   - All 15+ error types with detailed descriptions
   - Causes and solutions for each error
   - Severity levels explained
   - Wire sizing tables
   - RCD requirements
   - Romanian norm references

2. **[ERROR_QUICK_REFERENCE.md](./ERROR_QUICK_REFERENCE.md)** - Quick lookup guide
   - Visual error matrix
   - Common test schema errors
   - Component-specific errors
   - Step-by-step troubleshooting
   - Color code reference

### 🧪 Test Schemas

3. **[TEST_SCHEMAS_GUIDE.md](./TEST_SCHEMAS_GUIDE.md)** - Testing instructions
   - How to load test schemas
   - Detailed schema descriptions
   - What to test in each schema
   - Expected errors and states
   - Testing checklist
   - Tips and best practices

### 💻 Code Documentation

**Test Schemas File:** `src/testSchemas.ts`
- 5 complete test circuits
- Helper functions for loading schemas
- Clear and commented code

**Error Handling:** `src/lib/electricalUtils.ts`
- `analyzeElectricalFaults()` - Real-time fault detection
- `getErrorDetails()` - Error information retrieval
- `validateWireConnection()` - Wire validation

**Validation Engine:** `src/lib/apartmentElectrical.ts`
- `validateElectricalInstallation()` - Complete installation validation
- `calculateWireGauge()` - Wire sizing calculations
- `getRCDRequirement()` - RCD requirement by location
- `validateBreakerCoordination()` - Protection coordination

---

## 🎯 Quick Start

### Testing the PropertiesPanel

1. **Start the application:**
   ```bash
   npm run dev
   ```

2. **Load a test schema:**
   - Click the Database icon (💾) in the header
   - Choose "Error Circuit" for error testing
   - Or start with "Basic Motor Circuit" for normal operation

3. **Explore components:**
   - Click any component on the canvas
   - PropertiesPanel opens on the right
   - View/edit properties
   - See any errors

4. **Test error display:**
   - Load "Error Circuit" schema
   - Click the tripped MCB
   - See error details, causes, solutions
   - Click blown fuse
   - Click overheating wire

### Understanding Errors

When you see an error in PropertiesPanel:

```
┌─────────────────────────────────────┐
│ ⚠️ OVERLOAD_TRIP                    │
│ Severity: CRITICAL                  │
│                                     │
│ Descriere:                          │
│ Current exceeds rated value         │
│                                     │
│ Cauze Posibile:                     │
│ • Too many consumers                │
│ • Defective appliance               │
│ • Undersized protection             │
│                                     │
│ Soluții de Remediere:               │
│ 1. Reduce load                      │
│ 2. Check each appliance             │
│ 3. Size protection correctly        │
│                                     │
│ ⚠️ Warning: Fire hazard!            │
└─────────────────────────────────────┘
```

**What it tells you:**
- 🔴 **Type**: What went wrong
- 🎯 **Severity**: How urgent (CRITICAL/WARNING/INFO)
- 📝 **Description**: What happened
- ❓ **Causes**: Why it happened
- ✅ **Solutions**: How to fix it
- ⚠️ **Warning**: Safety notice

---

## 📊 Error Summary

### Critical Errors (Must Fix Immediately)

| Error | Risk | Components |
|-------|------|------------|
| `SHORT_CIRCUIT` | Fire, explosion | Any |
| `OVERLOAD_TRIP` | Equipment damage | MCB, MCCB |
| `PHASE_LOSS` | Motor destruction | Motor |
| `MISSING_GROUND` | Electrocution | Motor, Socket |
| `EARTH_LEAKAGE` | Electric shock | RCD, RCBO |

### Warning Errors (Fix Soon)

| Error | Risk | Components |
|-------|------|------------|
| `OVERCURRENT` | Overheating | Protection devices |
| `INVALID_CONNECTION` | Malfunction | Any |
| `WRONG_SECTION` | Fire risk | Wires |
| `OVER_TEMPERATURE` | Insulation damage | Wires |

### Info Errors (Review Later)

| Error | Risk | Components |
|-------|------|------------|
| `NO_POWER` | Not working | Any |
| `MISSING_NEUTRAL` | Won't operate | Lamp, Timer |

---

## 🔧 Test Schemas Overview

### 1. Basic Motor Circuit ✅
- **Purpose:** Learn normal motor installation
- **Components:** 5 (Source, MCB, Contactor, Thermal, Motor)
- **Expected:** No errors
- **Learn:** Component configuration

### 2. RCD Protection Circuit ✅
- **Purpose:** Understand RCD/RCBO protection
- **Components:** 5 (Source, RCD, RCBO, Fuse, Socket)
- **Expected:** No errors
- **Learn:** RCD configuration, sensitivity selection

### 3. Timer Control Circuit ✅
- **Purpose:** Timer-based automation
- **Components:** 5 (Source, Button, Timer, Contactor, Lamp)
- **Expected:** No errors
- **Learn:** Timer modes, control logic

### 4. Error Circuit 🔴
- **Purpose:** **Test error handling** ⭐
- **Components:** 4 (Source, MCB-tripped, Fuse-blown, Motor)
- **Expected:** Multiple errors
- **Learn:** Error display, troubleshooting

### 5. VFD Speed Control ✅
- **Purpose:** Variable frequency drive
- **Components:** 6 (Source, MCB, VFD, Ammeter, Voltmeter, Motor)
- **Expected:** No errors
- **Learn:** VFD parameters, speed control

---

## 📚 Key Concepts

### Wire Sizing (I7-2011 Table 4.3)

```
Current ≤ 13A  →  1.5 mm²  (Lighting)
Current ≤ 18A  →  2.5 mm²  (Sockets)
Current ≤ 24A  →  4.0 mm²  (Appliances)
Current ≤ 31A  →  6.0 mm²  (Ovens)
Current ≤ 42A  →  10 mm²   (Distribution)
```

### RCD Selection

```
Personal protection  →  30mA Type A
Fire protection      →  100-300mA Type AC
Equipment protection →  500mA Type AC
VFD/Inverter loads   →  30mA Type B
```

### MCB Trip Curves

```
Type B  →  3-5× In   (Resistive loads)
Type C  →  5-10× In  (Motors, general)  ← Most common
Type D  →  10-20× In (High inrush)
Type K  →  8-12× In  (Transformers)
Type Z  →  2-3× In   (Sensitive electronics)
```

---

## 🎓 Learning Path

### Beginner
1. Load "Basic Motor Circuit"
2. Click each component
3. Read properties
4. Understand the power flow
5. Try changing settings

### Intermediate
1. Load "RCD Protection Circuit"
2. Understand RCD vs RCBO
3. Try different sensitivities
4. Learn when RCD is needed
5. Test socket requirements

### Advanced
1. Load "Error Circuit"
2. Analyze each error
3. Understand root causes
4. Learn troubleshooting
5. Practice fixing issues

### Expert
1. Build your own circuit
2. Add proper protection
3. Run simulation
4. Fix any errors
5. Export and document

---

## 📖 Romanian Norm References

### I7-2011
**Design of Electrical Installations**
- Article 4.2: Minimum wire sizes
- Article 4.3: Circuit separation
- Article 4.4: RCD requirements
- Table 4.3: Current carrying capacity

### PE 116-94
**Protection Against Electric Shock**
- Grounding requirements
- Socket safety
- Installation practices

### NP 061-2002
**Lighting Installations**
- Lighting circuit design
- Maximum loads
- Wire sizing

---

## 🛠️ Development

### Adding New Error Types

1. Add to `ErrorType` in `src/types/electrical.ts`
2. Add details in `getErrorDetails()` in `src/lib/electricalUtils.ts`
3. Add validation logic in appropriate place
4. Document in `ELECTRICAL_ERRORS.md`

### Adding New Test Schemas

1. Add to `src/testSchemas.ts`
2. Include all components and wires
3. Add to `testSchemas` object
4. Add button in App.tsx header
5. Document in `TEST_SCHEMAS_GUIDE.md`

---

## 📝 File Structure

```
Electrical Learner/
├── src/
│   ├── components/
│   │   └── PropertiesPanel.tsx      # Error display component
│   ├── hooks/
│   │   └── useSimulation.ts          # Simulation logic
│   ├── lib/
│   │   ├── electricalUtils.ts        # Error utilities
│   │   └── apartmentElectrical.ts    # Validation engine
│   ├── types/
│   │   └── electrical.ts             # Type definitions
│   └── testSchemas.ts                # Test data
│
└── docs/
    ├── ELECTRICAL_ERRORS.md          # Complete error reference
    ├── ERROR_QUICK_REFERENCE.md      # Quick lookup
    ├── TEST_SCHEMAS_GUIDE.md         # Testing instructions
    └── README.md                     # This file
```

---

## 🆘 Getting Help

### Error Not Clearing?
1. Read the error details carefully
2. Check ALL the causes listed
3. Apply ALL the solutions
4. Reset the component if tripped
5. Restart simulation

### Don't Understand an Error?
1. Check `ELECTRICAL_ERRORS.md` for full explanation
2. Look at the error type in the reference table
3. Read the causes and solutions
4. Check the relevant Romanian norm
5. Review the component documentation

### Schema Not Working?
1. Verify all connections are made
2. Check for missing components
3. Ensure proper wire types
4. Verify voltages match
5. Check PE connections

---

## ✅ Checklist for Proper Installation

### Power Supply
- [ ] Source configured correctly (1-phase or 3-phase)
- [ ] Voltage appropriate (230V or 400V)
- [ ] PE available from source

### Protection Devices
- [ ] MCB/MCCB sized correctly (≥ load current)
- [ ] RCD with proper sensitivity (30mA for personal)
- [ ] Wire size matches protection rating
- [ ] All circuits have protection

### Loads
- [ ] Voltage matches source
- [ ] Current type matches (AC/DC)
- [ ] PE connected where required
- [ ] Neutral connected where needed

### Wiring
- [ ] Correct cross-section for current
- [ ] Correct wire types (L1/L2/L3/N/PE)
- [ ] No series connection of loads
- [ ] Separate circuits for lighting/sockets

### Safety
- [ ] All PE connections made
- [ ] RCD where required
- [ ] Proper circuit separation
- [ ] Emergency stop accessible

---

## 🎯 Common Mistakes to Avoid

❌ **Don't:**
- Connect L directly to N (short circuit)
- Use undersized wires for current
- Skip PE connections
- Mix lighting and socket circuits
- Use wrong RCD type for VFDs
- Exceed breaker capacity
- Connect motors without all 3 phases

✅ **Do:**
- Always connect PE
- Size wires per I7-2011 Table 4.3
- Use 30mA RCD for personal protection
- Separate circuits by type
- Match voltages between components
- Use proper protection for each circuit
- Connect all 3 phases to motors

---

## 📞 Support

For questions about:
- **Errors** → Check `ELECTRICAL_ERRORS.md`
- **Testing** → Check `TEST_SCHEMAS_GUIDE.md`
- **Quick reference** → Check `ERROR_QUICK_REFERENCE.md`
- **Code** → Check inline comments in source files

---

*Documentation created: 2026-04-12*
*Based on: I7-2011, PE 116-94, NP 061-2002*
*For: Electrical Learner Application v1.2.0*

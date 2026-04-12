# Quick Error Reference Guide

## Error Detection Matrix

### When you see these errors in PropertiesPanel:

```
┌─────────────────────────────────────────────────────────────────┐
│  ⚠️  Defecțiuni Detectate (3)                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  1️⃣  OVERLOAD_TRIP                                              │
│      Severitate: CRITICAL                                       │
│      ↳ MCB tripped due to excessive current                     │
│      → Check: Wire size, Load rating, Breaker rating            │
│                                                                 │
│  2️⃣  SHORT_CIRCUIT                                              │
│      Severitate: CRITICAL                                       │
│      ↳ Fuse blown from short circuit                            │
│      → Check: Wiring, Insulation, Load condition                │
│                                                                 │
│  3️⃣  NO_POWER                                                   │
│      Severitate: WARNING                                        │
│      ↳ Motor not receiving power                                │
│      → Check: Upstream protections, Connections                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Error Code Quick Reference

| Code | Name | Severity | Component | Action |
|------|------|----------|-----------|--------|
| `SHORT_CIRCUIT` | Scurtcircuit | 🔴 CRITICAL | Any | **STOP** - Disconnect power |
| `OVERLOAD` | Supraîncărcare | 🟠 WARNING | Protection | Reduce load |
| `OVERLOAD_TRIP` | Declanșare | 🔴 CRITICAL | MCB/MCCB | Reset after fix |
| `OVERCURRENT` | Supracurent | 🟠 WARNING | Protection | Check loads |
| `PHASE_LOSS` | Lipsă fază | 🔴 CRITICAL | Motor | **STOP MOTOR** |
| `MISSING_NEUTRAL` | Lipsă neutru | 🟡 WARNING | Any | Connect neutral |
| `MISSING_GROUND` | Lipsă împământare | 🔴 CRITICAL | Motor/Socket | Connect PE |
| `NO_POWER` | Fără alimentare | 🟡 WARNING | Any | Check upstream |
| `INVALID_CONNECTION` | Conexiune greșită | 🟠 WARNING | Any | Rewire correctly |
| `PHASE_MISMATCH` | Eroare faze | 🔴 CRITICAL | Any | Fix phase connection |
| `EARTH_LEAKAGE` | Curent scurgere | 🔴 CRITICAL | RCD | Find faulty load |
| `MISSING_RCD` | Lipsă RCD | 🔴 CRITICAL | System | Add RCD protection |
| `WRONG_SECTION` | Secțiune greșită | 🔴 CRITICAL | Wire | Use larger wire |
| `OVER_VOLTAGE` | Tensiune mare | 🟠 WARNING | Any | Add transformer |
| `UNDER_VOLTAGE` | Tensiune mică | 🟠 WARNING | Any | Check source |
| `OVER_TEMPERATURE` | Supraîncălzire | 🟠 WARNING | Wire/Thermal | Reduce current |

---

## Common Test Schema Errors

### Schema 1: Basic Motor Circuit
**Expected:** ✅ No errors if properly connected

**If you see errors:**
- `MISSING_GROUND` → Connect PE wire to motor
- `WRONG_SECTION` → Use 2.5mm² wire minimum
- `NO_POWER` → Turn on MCB and contactor

---

### Schema 2: RCD Protection Circuit
**Expected:** ✅ No errors if properly configured

**If you see errors:**
- `MISSING_GROUND` → Socket needs PE connection
- `INVALID_CONNECTION` → Check RCD type (A for VFD)
- `EARTH_LEAKAGE` → One load has insulation fault

---

### Schema 3: Timer Control Circuit
**Expected:** ✅ No errors (low current control)

**If you see errors:**
- `NO_POWER` → Connect power to timer
- `INVALID_CONNECTION` → Check coil voltage
- `MISSING_NEUTRAL` → Timer coil needs N

---

### Schema 4: Error Circuit ⚠️
**Expected:** 🔴 Multiple intentional errors

**This schema SHOWS:**
1. `OVERLOAD_TRIP` - MCB tripped (25A on 10A breaker)
2. `SHORT_CIRCUIT` - Fuse blown
3. `NO_POWER` - Motor not running
4. `OVER_TEMPERATURE` - Wire at 75°C

**This is for TESTING the error display!**

---

### Schema 5: VFD Control Circuit
**Expected:** ✅ No errors if properly set up

**If you see errors:**
- `INVALID_CONNECTION` → VFD needs Type B RCD
- `OVERCURRENT` → Motor drawing too much
- `PHASE_LOSS` → Check 3-phase connection

---

## How to Fix Errors

### Step-by-Step Troubleshooting

```
1. Read the error message
   ↓
2. Check severity level
   ├─ CRITICAL → Fix IMMEDIATELY
   └─ WARNING → Fix soon
   ↓
3. Read the causes
   ↓
4. Apply the solutions
   ↓
5. Reset the component (if tripped/blown)
   ↓
6. Re-run simulation
   ↓
7. Verify error is gone
```

---

## Component-Specific Errors

### MCB/MCCB
```
Common errors:
├─ OVERCURRENT → Load too high
├─ OVERLOAD_TRIP → Sustained overload
├─ SHORT_CIRCUIT → Instant trip
└─ MISSING_PHASE → Not connected properly

Fix:
├─ Reduce load current
├─ Check wire sizes
├─ Verify breaker rating
└─ Reset after fixing
```

### RCD/RCBO
```
Common errors:
├─ EARTH_LEAKAGE → Insulation fault
├─ MISSING_GROUND → PE not connected
└─ INVALID_CONNECTION → Wrong RCD type

Fix:
├─ Test with TEST button
├─ Disconnect loads one by one
├─ Check insulation
└─ Use correct RCD type (A/B)
```

### Motor
```
Common errors:
├─ PHASE_LOSS → Missing one phase
├─ NO_POWER → Not energized
├─ MISSING_GROUND → No PE connection
└─ OVERCURRENT → Overload

Fix:
├─ Check all 3 phases (L1, L2, L3)
├─ Verify contactor is ON
├─ Connect PE wire
└─ Reduce mechanical load
```

### Wire
```
Common errors:
├─ OVER_TEMPERATURE → Too much current
├─ WRONG_SECTION → Wire too thin
└─ OVERLOAD → Exceeds capacity

Fix:
├─ Use thicker wire
├─ Reduce current
├─ Check I7-2011 Table 4.3
└─ Improve ventilation
```

### Socket
```
Common errors:
├─ MISSING_GROUND → No earth connection
├─ MISSING_RCD → Need 30mA protection
└─ MISSING_NEUTRAL → Won't work

Fix:
├─ Connect PE (green-yellow)
├─ Add RCD protection
├─ Connect N properly
└─ Verify with tester
```

---

## Color Code Reference

### Wire Colors (IEC 60446)
- **Brown** → L1 (Phase 1)
- **Black** → L2 (Phase 2)
- **Grey** → L3 (Phase 3)
- **Blue** → N (Neutral)
- **Green/Yellow** → PE (Protective Earth)
- **Red** → DC+
- **Black** → DC-
- **White** → Signal/Control

### Error Colors in UI
- 🔴 **Red** → CRITICAL (stop immediately)
- 🟠 **Orange** → WARNING (fix soon)
- 🟡 **Yellow** → INFO (review later)
- 🟢 **Green** → OK/Resolved

---

## Safety Reminders

⚡ **Always:**
- Disconnect power before working
- Use proper PPE (gloves, goggles)
- Test before touching
- Follow lockout/tagout procedures

🚫 **Never:**
- Work on live circuits
- Replace breaker with higher rating without checking
- Ignore warning signs
- Bypass safety devices

✅ **Remember:**
- PE is LIFE SAFETY - always connect it
- RCD saves lives - use 30mA for personal protection
- Wire size matters - don't undersize
- Separation prevents fires - separate circuits

---

## Need Help?

If you encounter an error not listed here:

1. Check the **Error Details** in PropertiesPanel
2. Read the **Causes** section
3. Follow the **Solutions** step by step
4. Check **ELECTRICAL_ERRORS.md** for full documentation
5. Verify against **I7-2011** norm

---

*Last updated: 2026-04-12*
*Based on: I7-2011, PE 116-94, NP 061-2002*

# Test Schemas & Error Analysis

## Overview

The Electrical Learner application now includes **5 test schemas** that you can load to test the PropertiesPanel functionality and see various error conditions.

---

## How to Load Test Schemas

1. Click the **Database icon** (💾) in the top header (right side)
2. Select a test schema from the dropdown menu
3. The schema loads automatically on the canvas
4. Click on any component to see its properties and errors

---

## Test Schemas Summary

### 1️⃣ Basic Motor Circuit
**Components:**
- AC Source (3-phase, 400V)
- MCB (16A, Type C)
- Contactor (230V coil, 3 NO contacts)
- Thermal Relay (16A, Class 10)
- Motor (3kW, 400V, Delta connection)

**Expected State:** ✅ No errors (all properly connected)

**What to test:**
- Click MCB → See rated current (16A), trip curve (C)
- Click Contactor → See coil voltage (230V), contacts configuration
- Click Thermal Relay → See thermal class (10), status (COLD)
- Click Motor → See power (3kW), current (7A), speed (1450 RPM)
- Click wires → See section (2.5mm²), current (7A), temperature (35-38°C)

**Possible errors if misconfigured:**
- `MISSING_GROUND` - If PE not connected to motor
- `WRONG_SECTION` - If wire < 2.5mm² for this motor
- `NO_POWER` - If MCB or contactor is OFF

---

### 2️⃣ RCD Protection Circuit
**Components:**
- AC Source (1-phase, 230V)
- RCD (40A, 30mA, Type A)
- RCBO (16A, 30mA, Type C)
- Fuse (10A, gG type)
- Socket (230V, with PE)

**Expected State:** ✅ No errors (properly protected)

**What to test:**
- Click RCD → See sensitivity (30mA), type (A), trip time (30ms)
- Click RCBO → See combined protection (MCB + RCD)
- Click Fuse → See fuse type (gG), rated current (10A)
- Click Socket → See it has PE connection (safety)

**Possible errors:**
- `MISSING_GROUND` - If socket PE not connected
- `INVALID_CONNECTION` - If wrong RCD type for specific loads
- `EARTH_LEAKAGE` - If any load has insulation fault

---

### 3️⃣ Timer Control Circuit
**Components:**
- AC Source (1-phase, 230V)
- NO Button (Start)
- On-Delay Timer (5 seconds)
- Contactor (230V coil)
- Lamp (230V indicator)

**Expected State:** ✅ No errors (control circuit, low current)

**What to test:**
- Click Timer → See mode (ON_DELAY), value (5s), elapsed time
- Click NO Button → Toggle it ON/OFF to see control action
- Click Contactor → See coil energized state
- Click Lamp → See powered state

**Timer behavior:**
1. Press NO button → Timer starts
2. After 5 seconds → Timer output activates
3. Contactor energizes → Lamp turns ON

**Possible errors:**
- `NO_POWER` - If timer not connected to source
- `INVALID_CONNECTION` - If coil voltage mismatch
- `MISSING_NEUTRAL` - If timer coil missing N connection

---

### 4️⃣ Error Circuit ⚠️ (INTENTIONAL ERRORS)
**Components:**
- AC Source (3-phase, 400V)
- MCB (10A, Type B) - **TRIPPED**
- Fuse (6A, gG) - **BLOWN**
- Motor (5.5kW) - **NO POWER**

**Expected State:** 🔴 Multiple intentional errors

**Errors you'll see:**

#### Error 1: MCB Tripped
```
Type: OVERLOAD_TRIP
Severity: CRITICAL
Component: MCB Q1 (TRIPPED)
Cause: 25A current on 10A breaker
Wire: Overheating at 75°C (highlighted in red)
```

**What to test:**
- Click MCB → See it's tripped, check error details
- Click wire → See temperature (75°C), isOverheating (true)
- Read causes, solutions, and warning

#### Error 2: Fuse Blown
```
Type: SHORT_CIRCUIT
Severity: CRITICAL
Component: FUSE F1 (BLOWN)
Cause: Short circuit downstream
```

**What to test:**
- Click Fuse → See it's blown, check error details
- See the error chain reaction

#### Error 3: Motor No Power
```
Type: NO_POWER
Severity: WARNING
Component: MOTOR M2
Cause: Upstream fuse is blown
```

**What to test:**
- Click Motor → See it has no power
- Understand the cascade effect

**This schema is PERFECT for testing:**
- Error display in PropertiesPanel
- Severity badges (CRITICAL vs WARNING)
- Error causes and solutions
- Warning messages
- Wire overheating visualization
- Component state (tripped, blown)

---

### 5️⃣ VFD Speed Control Circuit
**Components:**
- AC Source (3-phase, 400V)
- MCB (25A, Type C)
- VFD (Variable Frequency Drive)
- Ammeter (showing 18.5A)
- Voltmeter (showing 280V)
- Motor (7.5kW, variable speed)

**Expected State:** ✅ No errors (properly configured)

**What to test:**
- Click VFD → See output frequency (35Hz), voltage (280V), ramp times
- Click Ammeter → See measured current (18.5A)
- Click Voltmeter → See measured voltage (280V)
- Click Motor → See reduced speed (1050 RPM at 35Hz)

**VFD behavior:**
- Output frequency: 35Hz (instead of 50Hz)
- Motor speed: 1050 RPM (reduced from 1450 RPM)
- Voltage: 280V (V/f ratio maintained)

**Possible errors:**
- `INVALID_CONNECTION` - If using Type AC RCD with VFD
- `OVERCURRENT` - If motor overload
- `PHASE_LOSS` - If missing phase input to VFD

---

## Error Categories

### Critical Errors (🔴 STOP IMMEDIATELY)

| Error | When | Component | Action |
|-------|------|-----------|--------|
| `SHORT_CIRCUIT` | Direct L-N connection | Any | Disconnect power |
| `OVERLOAD_TRIP` | Current > 1.5x rating | MCB/MCCB | Reset after fix |
| `PHASE_LOSS` | Missing phase | Motor | STOP motor |
| `MISSING_GROUND` | No PE connection | Motor/Socket | Connect PE |
| `EARTH_LEAKAGE` | Insulation fault | RCD | Find faulty load |
| `MISSING_RCD` | Required protection | System | Add RCD |

### Warning Errors (🟠 Fix Soon)

| Error | When | Component | Action |
|-------|------|-----------|--------|
| `OVERCURRENT` | Current > rating | Protection | Reduce load |
| `INVALID_CONNECTION` | Wrong wiring | Any | Rewire |
| `OVER_VOLTAGE` | Voltage mismatch | Any | Add transformer |
| `OVER_TEMPERATURE` | Too hot | Wire | Reduce current |
| `WRONG_SECTION` | Wire too thin | Wire | Use larger |

### Info Errors (🟡 Review Later)

| Error | When | Component | Action |
|-------|------|-----------|--------|
| `NO_POWER` | Not energized | Any | Check upstream |
| `MISSING_NEUTRAL` | N not connected | Lamp/Timer | Connect N |

---

## PropertiesPanel Features to Test

### Component Info Card
- ✅ Shows ID, type, label
- ✅ Displays power status

### Error Alerts Section
- ✅ Multiple errors display
- ✅ Severity badges (color-coded)
- ✅ Error descriptions
- ✅ Possible causes (bullet list)
- ✅ Solutions (numbered list)
- ✅ Warning messages (red box)

### Component-Specific Settings

**MCB/MCCB:**
- Rated current slider
- Trip curve selector (B/C/D/K/Z)
- Breaking capacity
- Reset button (when tripped)

**RCD/RCBO:**
- Sensitivity selector (10/30/100/300/500mA)
- RCD type (AC/A/F/B)
- Trip time display

**Contactor:**
- Coil voltage selector
- Main contacts (1-4 NO)
- Auxiliary contacts (NO/NC count)
- Manual coil test button

**Timer:**
- Timer mode (ON_DELAY/OFF_DELAY/STAR_DELTA/PULSE)
- Time setting input
- Elapsed time progress bar
- Output status indicator

**Motor:**
- Power selector (0.12-55kW)
- Connection type (STAR/DELTA)
- Speed, frequency, current display
- Direction status

**VFD:**
- Output frequency
- Ramp up/down times
- Current limit
- Output voltage

**Wires:**
- Conductor type (L1/L2/L3/N/PE)
- Cross-section selector
- Material (Copper/Aluminum)
- Length input
- Live measurements (current, voltage drop, temperature)
- Overheating warning animation

---

## Testing Checklist

### Basic Functionality
- [ ] Load each schema
- [ ] Click each component type
- [ ] Verify PropertiesPanel shows correct data
- [ ] Change some settings and verify they persist
- [ ] Delete a component and verify it works

### Error Display (Schema 4)
- [ ] Load "Error Circuit" schema
- [ ] Click tripped MCB → See error
- [ ] Click blown fuse → See error
- [ ] Click motor → See NO_POWER warning
- [ ] Click overheating wire → See temperature warning
- [ ] Verify error details are complete
- [ ] Check causes and solutions are shown
- [ ] Verify severity badges are color-coded

### Wire Properties
- [ ] Click any wire
- [ ] See live measurements
- [ ] Change wire section
- [ ] Change material
- [ ] Change length
- [ ] Verify temperature updates
- [ ] Check load percentage calculation

### Component Settings
- [ ] Change MCB rated current
- [ ] Change MCB trip curve
- [ ] Change RCD sensitivity
- [ ] Change timer value
- [ ] Toggle contactor coil
- [ ] Toggle manual switches
- [ ] Change motor power
- [ ] Change VFD frequency

### Reset Functions
- [ ] Trip an MCB (set current high)
- [ ] Click reset button
- [ ] Verify it resets
- [ ] Same for blown fuse
- [ ] Same for thermal relay

---

## Understanding the Simulation

### How Errors Are Generated

1. **Connection Validation** (on wire creation)
   - AC/DC compatibility check
   - Phase count validation
   - Voltage compatibility
   - Wire section vs current
   - Circuit type separation

2. **Simulation Loop** (every 100ms)
   - Power flow analysis
   - Current calculation
   - Protection device checking
   - Thermal relay modeling
   - Timer state updates
   - Wire temperature calculation

3. **Installation Validation** (continuous)
   - Multiple sources check
   - Missing connections
   - Wire gauge verification
   - RCD requirement check
   - Main breaker sizing

### Error Flow

```
User connects components
    ↓
Connection validation runs
    ↓
User starts simulation
    ↓
Power flow analysis
    ↓
Current & voltage calculated
    ↓
Protection devices checked
    ↓
If thresholds exceeded → Errors generated
    ↓
Errors displayed in PropertiesPanel
    ↓
User fixes issues
    ↓
Errors cleared
```

---

## Tips for Testing

### Best Testing Order
1. Start with **Schema 1** (Basic Motor) - Understand normal operation
2. Try **Schema 2** (RCD Protection) - See protection devices
3. Test **Schema 3** (Timer Control) - Understand timers
4. Load **Schema 4** (Error Circuit) - See error handling ⭐
5. Finish with **Schema 5** (VFD Control) - Advanced features

### What to Click
- **Components** → See their settings and errors
- **Wires** → See measurements and properties
- **Tripped devices** → See error details and reset
- **Powered devices** → See live status

### Settings to Try
- Change MCB from 16A to 10A on motor circuit
- Change RCD from 30mA to 300mA
- Change timer from 5s to 2s
- Toggle contactor coil ON/OFF
- Change wire section from 2.5mm² to 1.5mm²

---

## Documentation Files

- **ELECTRICAL_ERRORS.md** → Complete error reference with all types
- **ERROR_QUICK_REFERENCE.md** → Quick lookup guide
- **TEST_SCHEMAS_GUIDE.md** (this file) → Testing instructions

---

## Troubleshooting

### Schema doesn't load
- Reset simulation first (stop if running)
- Clear canvas
- Try loading again

### No errors showing
- Make sure simulation is running
- Click on component with errors
- Check PropertiesPanel is visible
- Errors badge in header shows count

### Can't see PropertiesPanel
- Select a component first
- Panel opens on the right
- May need to resize window

### Errors don't clear after fix
- Reset the component (reset button)
- Stop and restart simulation
- Clear errors manually if needed

---

## Next Steps

After testing the schemas:

1. **Build your own circuits** using the sidebar
2. **Add protections** (MCB, RCD, Fuse)
3. **Connect loads** (motors, lamps, sockets)
4. **Run simulation** and watch for errors
5. **Fix issues** using the error details
6. **Export schema** when done (JSON format)
7. **Generate compliance report** (PDF)

---

*Enjoy learning about electrical installations! ⚡*

*Based on Romanian norms: I7-2011, PE 116-94, NP 061-2002*

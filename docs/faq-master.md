# SANKETRA FAQ — Master Document

This document is the source of truth for the website's future FAQ section.
Each answer starts with a direct response, explains the mechanism in plain
language, and states the current status of the feature. Status labels used:

- **Implemented** — built and working in the current release.
- **Pending** — designed but not yet built or tested.
- **Planned** — future work, not started.
- **Out of scope** — not part of the current project.
- **Design requirement** — a stated principle for the system, not yet built.

**Status note for the whole document:** SANKETRA is a design-stage project.
The website, project definition and architecture exist. **No hardware build,
firmware, Android app or backend is implemented or tested yet.** Whenever an
answer says "the wearable", "the app" or "the backend", it refers to the
intended design unless it explicitly says otherwise.

External technical sources are linked directly in the relevant answers and documented in docs/research-register.md.

---

## 1. General Understanding

### 1.1 What is SANKETRA?

SANKETRA is a design-stage wearable personal-safety project. It explores a
small wrist-worn device that can raise a local alert through a deliberate wrist
gesture or a manual SOS button. The first build is intended to work locally,
without internet; a phone-connected alert pathway is planned for later.

A practical example: a user raises an alert by performing one predefined wrist
gesture, and the wearable responds with a buzzer and an LED. At the time of
writing this is a documented design, not a working product.

**Status:** Project concept and architecture documented; build pending.

### 1.2 Why does a wearable trigger matter?

Because in some situations reaching for and operating a phone is inconvenient.
SANKETRA explores whether a deliberate physical trigger on the wrist can be
easier to use than a phone in those moments. It does not claim to be faster or
more reliable than a phone; that comparison requires testing that has not been
done.

**Status:** Design intent documented; validation pending.

### 1.3 What is the difference between "local" and "remote" in SANKETRA?

A **local alert** happens on the wearable itself — the buzzer sounds and the LED
lights when a trigger is accepted. A **remote alert** would notify other people
through a phone and the internet. The first build covers only the local path.
Remote alerts are planned and require the phone and a backend service.

**Status:** Local path designed (pending build); remote path planned.

### 1.4 Is SANKETRA a certified safety product or an emergency service?

No. SANKETRA is an engineering prototype design. It is not a certified safety
product, not a deployed emergency service, and not a replacement for emergency
services. It makes no certification or compliance claim.

**Status:** Not certified; out of scope for the current build.

---

## 2. Problem and Use Cases

### 2.1 What problem is SANKETRA exploring?

It explores a simpler, more deliberate way to raise an alert when using a phone
is awkward. The idea is a wearable with two independent triggers — a wrist
gesture and a physical button — and clear local feedback so the user knows the
trigger was recognised.

**Status:** Problem statement documented.

### 2.2 What use cases is it intended for?

Situations where reaching for a phone is inconvenient and a quick, deliberate
physical action is useful. SANKETRA does not claim any specific real-world
outcome yet, because no field testing has been done.

**Status:** Intended use cases described; validation pending.

### 2.3 Does SANKETRA contact the police or emergency services automatically?

No. Automatic emergency-service contact is **out of scope** for the current
first-build design. Any future notification would go to a trusted group chosen
by the user, and would require the connected phone and backend, which are not
built.

**Status:** Out of scope.

---

## 3. Hardware and Components

### 3.1 Which controller does SANKETRA use?

The primary controller candidate is the **ESP32-C3 Super Mini**, with an
**ESP32 DevKit** as the fallback board. The ESP32-C3 is a single-core RISC-V
microcontroller running at up to 160 MHz with 400 KB of on-chip SRAM, and it
includes Wi-Fi and Bluetooth 5 (LE)
([Espressif](https://www.espressif.com/en/products/socs/esp32-c3)).

The exact board, its acquisition, pin mapping and board-level testing are still
pending. Wi-Fi and Bluetooth LE are on the chip, but the proposed local alert
path does not use network connectivity.

**Status:** Pending build.

### 3.2 What does the MPU6050 do?

The MPU6050 is the proposed motion sensor. It is a 6-axis sensor that combines
a 3-axis accelerometer (which measures acceleration, including the pull of
gravity) and a 3-axis gyroscope (which measures rotation rate), communicating
over an I²C bus
([MPU-6050 specification](https://cdn.sparkfun.com/assets/a/4/6/8/e/MPU_6050.pdf)).
In SANKETRA it is intended to detect one predefined wrist gesture.

**Status:** Pending testing; calibration of the gesture is not done.

### 3.3 Why is the ESP32-C3 chosen, and what does it process?

The ESP32-C3 is intended to receive readings from the MPU6050 and the SOS
button, decide whether a valid trigger occurred, and drive the buzzer and LED.
Its job is rule-based: check the sensor values against a threshold and time
window, accept a button press, and manage the alert state.

**Status:** Pending build; pin mapping and board testing not done.

### 3.4 What are the buzzer and LED for?

They are the planned **local feedback** outputs. The buzzer gives an audible
signal and the LED a visible signal after a trigger is accepted. The exact
feedback patterns have not been specified or hardware-tested.

**Status:** Pending testing.

### 3.5 What hardware is explicitly NOT in the first build?

There is no GPS module on the wearable, no cellular modem, and no SMS/calling
hardware in the proposed first build. Those functions are out of scope for the
current design. Any location feature would come from the phone, not the
wearable.

**Status:** Out of scope for the first build.

---

## 4. Gesture Detection and Manual SOS

### 4.1 What are the two trigger methods?

There are two separate trigger methods. **Input 1** is a wrist gesture detected
by the MPU6050. **Input 2** is a physical SOS button. Both are designed to feed
the controller, which then produces the local response. They are independent so
that a manual press does not depend on gesture detection working.

**Status:** Design documented; both pending build and testing.

### 4.2 How is the wrist gesture detected?

The intended approach is **deterministic and rule-based, not AI or machine
learning**. The MPU6050 readings are to be checked against a calibrated
threshold and a time window that describe one predefined gesture. If the
pattern matches, the trigger is accepted.

A practical example of the idea: a gesture might be recognised only if a
rotation exceeds a threshold within a set window. The actual threshold and
window values are not yet defined or calibrated.

**Status:** Pending testing; calibration not done.

### 4.3 Why rule-based gesture detection instead of machine learning?

A deterministic rule is simpler to understand, test and explain, and it needs
far fewer resources than training and running a model on a microcontroller.
It also makes failures easier to reason about. This is a design choice, not a
claim that it is more accurate — accuracy has not been measured.

**Status:** Design choice documented.

### 4.4 How does the manual SOS button differ from the gesture?

The button is a separate, physical input designed to trigger the local response
without relying on gesture recognition. Its behaviour — such as how a press is
read — is not yet defined and has not been tested.

**Status:** Pending build and testing.

### 4.5 Could the gesture or button be triggered by accident?

That is a known reliability question. Because the gesture thresholds are not
calibrated and no testing has been done, false triggers and missed triggers
cannot yet be quantified. The planned test plan includes checking for false and
missed triggers.

**Status:** Pending testing.

---

## 5. Connectivity, Bluetooth and GPS

### 5.1 What is BLE, and what is it planned to do?

BLE stands for **Bluetooth Low Energy**, a short-range, low-power wireless
standard designed for small, periodic data exchange between nearby devices
([Bluetooth SIG](https://www.bluetooth.com/learn-about-bluetooth/tech-overview/)).
It is planned as the nearby link from the wearable to a phone.

**Status:** Planned.

### 5.2 What are the limitations of BLE?

BLE is intended for nearby, low-power communication in SANKETRA. Its practical range depends on the hardware, antenna, Bluetooth mode and surrounding environment. Although some BLE implementations support extended range, SANKETRA has not selected or tested a range configuration. BLE alone cannot deliver an alert to remote contacts; that requires the phone and an internet-connected service.

**Status:** Technology constraint; relevant to the planned design.

### 5.3 How is the phone connected to the wearable?

The planned path is: wearable → BLE → Android app. On Android, BLE uses the
Generic Attribute Profile (GATT) to exchange data with a device, and the app
needs Bluetooth permissions to connect
([Android BLE](https://developer.android.com/develop/connectivity/bluetooth/ble/ble-overview)).
No GATT service, characteristic or app code exists yet.

**Status:** Planned; not implemented.

### 5.4 Where does GPS location come from?

From the **phone**, not the wearable. The planned Android app would use the
phone's location service to attach location to an alert. There is no
independent GPS module in the current first-build design.

**Status:** Planned; the app is not built.

### 5.5 How is phone-based GPS different from independent GPS?

Independent GPS would mean a GPS receiver inside the wearable, which the first
build does not include. Phone-based GPS means the location comes from the
paired phone. This has a practical consequence: location is only available when
the phone is connected, has a location fix, and has been granted location
permission.

**Status:** First-build design uses no wearable GPS; phone GPS is planned.

### 5.6 What happens when there is no internet?

The local warning still works by design: the buzzer and LED path is meant to
run without Wi-Fi or internet. However, remote alerts require the connected
phone and an internet/backend pathway, so without internet a remote
notification cannot be delivered.

**Status:** Local path designed (pending build); remote path planned.

---

## 6. Android Application

### 6.1 What is the Android app expected to do?

The planned companion app is intended to receive the wearable's alert over BLE,
read the phone's location, and pass an alert to a backend service that notifies
a trusted group. It is also where permissions such as Bluetooth and location
would be requested.

**Status:** Planned; not implemented.

### 6.2 Is the Android app available to download?

No. A public Android APK is **not available**. The app is a planned component,
and no download link exists.

**Status:** Unavailable / planned.

### 6.3 Which Android permissions may be needed, and why?

Two categories are relevant by design. **Bluetooth permissions** are needed for
the app to scan for and connect to the wearable
([Android BLE](https://developer.android.com/develop/connectivity/bluetooth/ble/ble-overview)).
**Location permissions** are needed to attach location to an alert: Android
separates approximate (`ACCESS_COARSE_LOCATION`) from precise
(`ACCESS_FINE_LOCATION`). If the app needs to access location while running in the background, Android requires the appropriate background-location permission and applies additional restrictions. The exact permission requirements will depend on the final app architecture.
([location permissions](https://developer.android.com/develop/sensors-and-location/location/permissions),
[background location](https://developer.android.com/develop/sensors-and-location/location/background)).
These are design requirements; the app does not request any permission today.

**Status:** Design requirement; not implemented.

---

## 7. Security and Privacy

### 7.1 What does "SOS message integrity" mean?

It is a design requirement that an alert travelling between phone and backend
be tamper-evident and tied to a single authenticated event, and that duplicate
or replayed alerts not trigger repeated notifications. This is a stated
requirement, not a built control.

**Status:** Design requirement; not implemented.

### 7.2 How should trusted-contact access control work?

As a design requirement: a contact should only see alerts from groups they
belong to and are explicitly authorised for, and group membership should be
enforced on the server rather than trusted from the client.

**Status:** Design requirement; not implemented.

### 7.3 How is location privacy intended to be handled?

As a design requirement, location shared with a trusted group should be
purpose-limited to the alert it belongs to, and precise location should not be
kept longer than the event requires or exposed publicly.

**Status:** Design requirement; not implemented.

### 7.4 What is permission minimization?

It is the principle of requesting only the permissions a feature actually needs,
explaining them in context, and making them refusable without breaking the local
wearable alert. Android's separate coarse/fine/background location permissions
are the platform mechanism this requirement is built around
([location permissions](https://developer.android.com/develop/sensors-and-location/location/permissions)).

**Status:** Design requirement; not implemented.

### 7.5 How should secure communication be designed?

As a design requirement, connected paths should use transport encryption and
authenticated endpoints, and BLE should be treated as a nearby link rather than
a secure channel to remote contacts.

**Status:** Design requirement; not implemented.

### 7.6 Is SANKETRA certified, audited or compliant with OWASP MASVS?

No. SANKETRA makes no certification, audit, penetration-testing or OWASP MASVS
compliance claim. MASVS is a verification standard for mobile app security, and
an assessment against it is a separate process that has not been performed
([OWASP MASVS](https://mas.owasp.org/MASVS/),
[assessment and certification](https://mas.owasp.org/MASVS/04-Assessment_and_Certification/)).

**Status:** No audit or certification exists.

### 7.7 What is the threat-modeling approach?

The planned approach starts with a threat model covering spoofed alerts,
unauthorised group access, replay and location over-sharing before
implementation and security testing begin. Security principles are design
requirements only; none are implemented or tested yet.

**Status:** Design requirement; not implemented.

---

## 8. Reliability, Limitations and Safety

### 8.1 What happens if the phone is disconnected or out of battery?

The local wearable alert is designed to be independent of the phone, so the
buzzer and LED path is intended to keep working. Remote notification would not
be possible in that case, because the connected pathway depends on the phone
and internet.

**Status:** Local path designed (pending build); remote path planned.

### 8.2 How reliable is the gesture detection?

Reliability has not been measured. The gesture thresholds are not calibrated
and no hardware testing has been done, so the rate of false or missed triggers
is unknown until the planned validation is performed.

**Status:** Pending testing.

### 8.3 Can SANKETRA replace emergency services?

No. It is an engineering prototype, not a certified safety product or a
deployed emergency service, and automatic emergency-service contact is out of
scope. It should not be relied on as a replacement for emergency services.

**Status:** Out of scope; not certified.

### 8.4 What are the main limitations today?

No physical build exists; gesture thresholds are not calibrated; feedback
patterns are not specified; the app, backend and connected pathway are not
implemented; and there is no independent GPS on the wearable.

**Status:** Current design-stage limitations.

---

## 9. Development Status and Future Plans

### 9.1 What is implemented today?

Only the written project definition and architecture, plus this website. No
hardware, firmware, Android app, backend or connected feature is implemented
or tested.

**Status:** Documented only.

### 9.2 What is pending build or testing?

The physical wearable prototype and the manual SOS button are pending build.
Gesture and button validation, and buzzer/LED feedback, are pending testing.

**Status:** Pending build / pending testing.

### 9.3 What is planned for the future?

The connected pathway: a BLE wearable-to-phone link, an Android companion app,
phone-based GPS, a backend, a trusted group of 2–20 people, and trusted-group
notifications. None of these is operational.

**Status:** Planned.

### 9.4 What testing and validation are still required?

The proposed test plan covers calibrating the predefined gesture, checking
independent manual-button activation, buzzer/LED response, and false or missed
triggers. No physical build or hardware-test results are available yet.

**Status:** Pending.

### 9.5 What is the trusted group, and is it implemented?

A trusted group of 2–20 people is a SANKETRA project design target for remote alerts, not a platform limit. It is
not implemented. Notifications to that group depend on the unbuilt phone app
and backend.

**Status:** Planned; not implemented.

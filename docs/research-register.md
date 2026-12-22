# SANKETRA Research Register

This register records the authoritative sources used to write the project's
FAQ and technical documentation. Each entry lists what the source is, the
exact claim it supports, and any caveat about how far the claim can be pushed.

All sources below were retrieved on **2026-12-22**. Verification status
definitions:

- **Verified** — the page/document was retrieved and the stated claim appears
  in it.
- **Partially verified** — the URL was reachable and the topic confirmed, but
  the exact wording could not be extracted (for example, a PDF that could not
  be parsed in this environment).

The project-level statuses used in the FAQ (implemented / pending / planned /
out of scope) come from the website and repository, not from these external
sources.

---

## 1. ESP32-C3 product page

| Field | Detail |
|---|---|
| Source title | ESP32-C3 Wi-Fi & Bluetooth 5 (LE) MCU |
| Publisher | Espressif Systems |
| Official URL | https://www.espressif.com/en/products/socs/esp32-c3 |
| Topic | Microcontroller specifications |
| Verification status | Verified (HTTP 200; page retrieved) |

**Claim supported.** The ESP32-C3 is a single-core RISC-V microcontroller with a maximum clock speed of 160 MHz, 400 KB of internal RAM, and 22 configurable GPIOs. It integrates Wi-Fi and Bluetooth 5 (LE), and lists security features including RSA-3072-based secure boot, AES-128/256-XTS-based flash encryption, a digital signature peripheral and an HMAC peripheral.

**Limitation or caveat.** This supports the general capability of the SoC. It does not say anything about SANKETRA's chosen board, pin mapping, or whether network features are used by the project. The project does not use these wireless capabilities for the local alert path.

---

## 2. ESP32-C3 datasheet

| Field | Detail |
|---|---|
| Source title | ESP32-C3 Series Datasheet (PDF) |
| Publisher | Espressif Systems |
| Official URL | https://documentation.espressif.com/esp32-c3_datasheet_en.pdf |
| Topic | Detailed device specifications and electrical characteristics |
| Verification status | Partially verified (HTTP 200; PDF reachable, but not parsed in this environment) |

**Claim supported.** The datasheet is the primary source for board-level details such as pin functions, electrical limits, ADC channels and peripheral availability when the hardware is actually built.

**Limitation or caveat.** The document is a PDF and could not be text-extracted here. No specific electrical value, pin assignment or threshold from it is quoted in the FAQ because those details are pending the build and are not confirmed project decisions.

---

## 3. MPU-6050 product specification

| Field | Detail |
|---|---|
| Source title | MPU-6000 and MPU-6050 Product Specification |
| Publisher | TDK InvenSense (hosted by SparkFun) |
| Official URL | https://cdn.sparkfun.com/assets/a/4/6/8/e/MPU_6050.pdf |
| Topic | Inertial sensor specifications |
| Verification status | Verified — relevant sensor architecture and interface details confirmed against the product specification, Sections 5 and 7. |

**Claim supported.** The MPU-6050 is a 6-axis motion sensor that combines a 3-axis gyroscope and a 3-axis accelerometer on one device, communicating with a host over I²C, with 16-bit sensor outputs. This supports describing what the sensor measures and how it connects to a controller.

**Limitation or caveat.** The specification gives sensor capabilities and ranges. It does not define a gesture, a threshold or a time window. Those are SANKETRA design choices that remain to be calibrated. The register-map details seen (for example ±2 g to ±16 g accelerometer ranges and ±250 °/s to ±2000 °/s gyroscope ranges) are capabilities, not project settings.

---

## 4. Android Bluetooth Low Energy overview

| Field | Detail |
|---|---|
| Source title | Bluetooth Low Energy |
| Publisher | Android Developers (Google) |
| Official URL | https://developer.android.com/develop/connectivity/bluetooth/ble/ble-overview |
| Topic | How Android apps use BLE |
| Verification status | Verified (HTTP 200; page retrieved) |

**Claim supported.** BLE on Android uses the Generic Attribute Profile (GATT) to exchange data with a device; an app connects to a device and reads/writes characteristics. Access requires the Bluetooth permissions (on modern Android, runtime permissions such as `BLUETOOTH_CONNECT` and `BLUETOOTH_SCAN`).

**Limitation or caveat.** This describes the platform mechanism, not a SANKETRA implementation. The app is planned, so no GATT service, characteristic or permission request exists yet. BLE is a short-range nearby link, not an internet transport.

---

## 5. Android location permissions

| Field | Detail |
|---|---|
| Source title | Request location permissions |
| Publisher | Android Developers (Google) |
| Official URL | https://developer.android.com/develop/sensors-and-location/location/permissions |
| Topic | Fine vs coarse location and runtime permission requests |
| Verification status | Verified (HTTP 200; page retrieved) |

**Claim supported.** Android separates approximate location (`ACCESS_COARSE_LOCATION`) from precise location (`ACCESS_FINE_LOCATION`). Location is a runtime permission the user must grant, and apps should request only the precision they actually need.

**Limitation or caveat.** This supports the design requirement for permission minimization. It does not mean the SANKETRA app requests or holds any permission today; the app is not built.

---

## 6. Android background location

| Field | Detail |
|---|---|
| Source title | Access location in the background |
| Publisher | Android Developers (Google) |
| Official URL | https://developer.android.com/develop/sensors-and-location/location/background |
| Topic | Background location access restrictions |
| Verification status | Verified (HTTP 200; page retrieved) |

**Claim supported.** Background location requires a separate permission (`ACCESS_BACKGROUND_LOCATION`) and, on Android 11 and later, the user must grant it from system settings rather than a simple in-app prompt. Apps are expected to request foreground location first and explain why background access is needed.

**Limitation or caveat.** This is a platform constraint the planned app will have to respect. It is not a SANKETRA feature and is not implemented.

---

## 7. Bluetooth technology overview

| Field | Detail |
|---|---|
| Source title | Bluetooth Technology Overview |
| Publisher | Bluetooth SIG |
| Official URL | https://www.bluetooth.com/learn-about-bluetooth/tech-overview/ |
| Topic | Bluetooth Classic and Bluetooth Low Energy |
| Verification status | Verified (HTTP 200; page retrieved) |

**Claim supported.** Bluetooth Low Energy (BLE) is designed for low-power, short-range communication between devices, distinct from Classic Bluetooth. It is intended for small, periodic data exchange rather than high-bandwidth or long-distance links.

**Limitation or caveat.** The SIG overview describes the technology, not a range figure for SANKETRA. The project does not claim any wireless range, because no hardware has been measured. BLE alone does not reach remote contacts.

---

## 8. OWASP MASVS

| Field | Detail |
|---|---|
| Source title | OWASP Mobile Application Security Verification Standard (MASVS) |
| Publisher | OWASP Foundation |
| Official URL | https://mas.owasp.org/MASVS/ |
| Topic | Mobile app security verification requirements |
| Verification status | Verified (HTTP 200; page retrieved) |

**Claim supported.** MASVS is a standard of security requirements for mobile apps, organised into categories (for example storage, cryptography, authentication, network communication, platform interaction, code quality and resilience). It is a verification standard that teams can use to structure security requirements and testing.

**Limitation or caveat.** Using MASVS as a reference is **not** a certification, an audit or proof that an app is secure. SANKETRA has not assessed its (unbuilt) app against MASVS and makes no compliance claim.

---

## 9. OWASP MASVS assessment and certification

| Field | Detail |
|---|---|
| Source title | MASVS — Assessment and Certification |
| Publisher | OWASP Foundation |
| Official URL | https://mas.owasp.org/MASVS/04-Assessment_and_Certification/ |
| Topic | Verification levels and the meaning of assessment |
| Verification status | Verified (HTTP 200; page retrieved) |

**Claim supported.** MASVS defines verification levels (L1, L2, L3) that increase in assurance, and assessment is the process of checking an app against the requirements. The standard itself does not certify an app; independent third parties may offer assessment or assurance services, but these do not constitute official OWASP certification. Any such claim must clearly identify the assessor and the scope of the assessment.

**Limitation or caveat.** No such assessment or certification exists for SANKETRA. This source only confirms why the project must not claim MASVS compliance or certification.

---

## Additional sources

| Field | Detail |
|---|---|
| Source title | ESP32-C3 Series Datasheet (HTML documentation index) |
| Publisher | Espressif Systems |
| Official URL | https://www.espressif.com/en/support/documents/technical-documents |
| Topic | Official technical documentation index for Espressif chips |
| Verification status | Not retrieved (index page listed for reference only) |

**Caveat.** Listed as the place to find the current datasheet and errata when hardware work begins. No claim in the FAQ depends on it.

---

## Source usage map

| FAQ area | Primary sources |
|---|---|
| Controller, Wi-Fi/BLE on-chip capability | 1, 2 |
| Motion sensor (accelerometer + gyroscope) | 3 |
| BLE meaning and Android BLE mechanics | 4, 7 |
| Phone-based GPS and permissions | 5, 6 |
| Security requirements and certification boundaries | 8, 9 |

## Claims deliberately NOT made

- No wireless range, battery life, detection latency or accuracy figures.
- No GPIO pin assignments, wiring or sensor thresholds.
- No claim that any security control, audit or certification exists.
- No claim that the Android app, backend or connected pathway is operational.

# AlienHunt
### Android social deduction game | Java · SQLite · Node.js · Azure

An educational mobile game prototype in which a human player investigates a space station, interviews computer-controlled characters, collects testimony and votes to identify a hidden alien. This cloud-connected edition combines native Android gameplay with an independently deployed email verification and password recovery backend.

## Version and Development Status

This repository documents the initial educational version of AlienHunt, which uses local and backend SQLite databases and a Microsoft Azure virtual machine for cloud-based email verification and password recovery. This version includes a subset of the planned gameplay features.

A more advanced version based on Firebase is currently under development, aiming to deliver full gameplay functionality, greater configuration flexibility, and a more professional cloud-connected architecture.

Firebase-based functionality is not part of the current SQLite/Azure version.

## Academic context

AlienHunt is a collaborative academic project developed as part of the Higher Vocational Training Programme in Multiplatform Application Development (DAM) at MEDAC, during the 2026–2027 academic year, for the module **Programación multimedia y dispositivos móviles** (Multimedia Programming and Mobile Devices).

The game is a team project. The portfolio highlights below describe the capabilities of the project as a whole, rather than attributing all development to a single contributor.

## My Individual Contributions

Within this collaborative project, I was responsible for the following areas:

- Design and implementation of the Android and backend SQLite databases, including their schemas and account/verification data management.
- Android user registration, login and local account management.
- Password hashing and authentication security.
- Email verification and OTP-based password recovery.
- REST API development using Node.js and Express.
- Integration of the Android application with the cloud backend over HTTPS.
- Microsoft Azure virtual machine configuration and backend deployment.
- Nginx reverse proxy, TLS certificates and systemd service configuration.
- APK generation and testing on physical Android devices.
- Technical documentation and GitHub repository management.

The gameplay and other team-developed features are presented as collective project achievements.

## Portfolio highlights
- Native Android development with Java, XML layouts, custom map rendering and Gradle.
- Rule-based NPC simulation, movement, visibility, witness histories, emergency meetings and voting.
- Device-local SQLite account storage and password hashing.
- Asynchronous HTTPS REST integration with Node.js and Express.
- Azure Linux VM deployment using Nginx, Let's Encrypt TLS and systemd.
- Transactional email via Brevo, expiring verification tokens, one-time password recovery and request throttling.
- Physical Android device testing and standalone APK generation.

## Application screenshots

Real screenshots captured on a physical Android device; personal information has been redacted.

| Login | Registration |
| :---: | :---: |
| <img src="docs/screenshots/02-login.webp" width="240" alt="Login screen"> | <img src="docs/screenshots/03-registration.webp" width="240" alt="Registration screen"> |

**Interactive station map**

<img src="docs/screenshots/08-station-map.webp" width="720" alt="Station map and gameplay">

**Emergency meeting and voting**

<img src="docs/screenshots/13-emergency-meeting.webp" width="720" alt="Emergency meeting">

<img src="docs/screenshots/16-voting-result.webp" width="720" alt="Voting results">

[Explore the complete 21-screen visual walkthrough →](docs/SHOWCASE.md)

## System architecture

```mermaid
flowchart TB
  subgraph Android["Android device"]
    UI["Activities and XML UI"]
    GAME["Game engine: JuegoEstacion"]
    MAP["Map and NPC simulation"]
    LOCAL[("SQLite: usuarios.db")]
    PROFILE["SharedPreferences: profile"]
    API["AuthApi: background HTTP"]
    UI --> GAME --> MAP
    UI --> LOCAL
    UI --> PROFILE
    UI --> API
  end
  subgraph Azure["Azure VM — Ubuntu 24.04"]
    NGINX["Nginx reverse proxy / TLS"]
    NODE["Express REST API / systemd"]
    DB[("SQLite: verification.db")]
    NGINX --> NODE --> DB
  end
  API -->|HTTPS| NGINX
  NODE -->|Transactional email| BREVO["Brevo"]
  BREVO --> MAIL["User mailbox"]
  MAIL -->|Confirmation link| NGINX
```

The server manages email ownership verification and recovery grants, **not** centralized user credentials or multiplayer game state.

## Gameplay scenario
1. Register with a real email address and confirm ownership using the emailed link.
2. Log in, accept the terms and select a local player profile.
3. Enter the station: one human and nine NPCs, including one hidden alien.
4. Navigate rooms, observe nearby characters and question witnesses.
5. Review the notebook, report discoveries or call an emergency meeting.
6. Compare testimonies and vote to identify the alien.
7. Start a new independent game when finished.

## Technical stack

| Layer | Technology |
|---|---|
| Mobile | Android SDK, Java 11 source compatibility, XML, AndroidX, Material |
| Build | Gradle, Android Studio; minimum API 24 |
| Local persistence | Android SQLite, SharedPreferences |
| Networking | HttpURLConnection, ExecutorService, main-thread callbacks, JSON |
| Backend | Node.js, Express 5, built-in node:sqlite |
| Infrastructure | Azure VM, Ubuntu, Nginx, systemd, HTTPS |
| Email | Brevo transactional API |
| Version control | Git and GitHub |

## Authentication and security
Registration stores a pending account locally. The backend sends a 24-hour verification link; an explicit POST confirms ownership. The app checks verification with a request ID and private polling secret. Password recovery uses a six-digit OTP valid for five minutes, at most five attempts, and a single-use ten-minute reset grant. The password is updated on the device, not sent to the backend. Tokens are hashed, OTPs use keyed HMAC, and email requests are rate limited. These are prototype safeguards, not a production security certification.

## Installation and testing
Open the Android project in Android Studio, sync Gradle and generate a debug APK using **Build → Generate App Bundles or APKs → Generate APKs**. Install the APK on an Android device. The Azure backend must be reachable for email verification and recovery. Use a fresh email registration on the device; accounts are not synchronized across phones.

A physical-device demonstration confirmed the HTTPS health endpoint, gameplay and password recovery UI; the supplied screenshots document the observed flow. No automated test coverage or load-test results are claimed.

## Documentation
- [Architecture and API](docs/ARCHITECTURE.md)
- [Visual walkthrough](docs/SHOWCASE.md)
- [Development notes — English](DEVELOPMENT_EN.md)
- [Notas de desarrollo — Español](DEVELOPMENT_ES.md)

## Scope and next steps
This is an educational single-player prototype with NPC opponents. Multiple phones may run independent games; shared online matches, cloud account synchronization and central profiles are not implemented. A more advanced Firebase-based version is currently under development and is not part of this release.

The project uses Alien/Predator-themed artwork. It is an educational, unofficial prototype; third-party artwork and branding remain subject to their respective rights. Review asset permissions before distributing publicly.

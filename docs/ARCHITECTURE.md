# Architecture and engineering notes

## Components
| Component | Responsibility |
|---|---|
| Login, Registerarse, ResetPassword | Native authentication screens |
| AuthApi | Asynchronous JSON HTTP calls, timeouts and UI-thread callbacks |
| DBHelper, UserManager, PasswordUtils | Local account persistence and password verification |
| PerfilStorage | Local name and avatar preferences |
| JuegoEstacion, Jugador, Estacion | Simulation, game phases, movement and player state |
| MapaActivity, MapaView | Landscape interaction and map rendering |
| verificationRoutes.js | REST endpoints and confirmation page |
| emailVerificationService.js | Token creation, confirmation and polling |
| otpService.js | OTP validation and one-time recovery grants |
| rateLimitService.js | Transactional email throttling |
| emailService.js | Brevo delivery |

## Data ownership

```mermaid
erDiagram
  ANDROID_USUARIOS {
    int id PK
    string email UK
    string password_hash
    int is_verified
    string request_id
    string client_secret
  }
  EMAIL_VERIFICATIONS {
    string request_id PK
    string email
    string token_hash UK
    string client_secret_hash
    int created_at
    int expires_at
    int verified_at
  }
  VERIFICATION_REQUESTS {
    string id PK
    string email
    string purpose
    string code_hash
    int expires_at
    int attempts
    int created_at
    int consumed_at
  }
  RESET_GRANTS {
    string grant_hash PK
    string email
    int expires_at
    int consumed_at
  }
  EMAIL_RATE_LIMITS {
    string kind
    string key_hash
    int sent_at
  }
```

The first table resides on the Android device; the other four reside in the backend SQLite database. This diagram intentionally shows no enforced cross-database foreign keys. Game state is in memory; player preferences are stored separately on the device.

## Registration sequence

```mermaid
sequenceDiagram
  actor U as User
  participant A as Android
  participant L as Local SQLite
  participant S as Azure API
  participant M as Brevo
  U->>A: Enter email and password
  A->>S: POST send-verification
  S->>M: Deliver confirmation link
  S-->>A: Request ID and private polling secret
  A->>L: Persist pending account
  U->>S: Open link (GET)
  U->>S: Confirm ownership (POST)
  A->>S: POST verification-status
  S-->>A: verified
  A->>L: Activate local account
  U->>A: Log in with local credentials
```

## Password recovery sequence

```mermaid
sequenceDiagram
  actor U as User
  participant A as Android
  participant S as Azure API
  participant M as Brevo
  participant L as Local SQLite
  U->>A: Request password recovery
  A->>S: POST reset/request
  S->>M: Email OTP if eligible
  S-->>A: Generic response and request ID
  U->>A: Enter six-digit code
  A->>S: POST reset/verify
  S-->>A: Single-use reset grant
  U->>A: Enter new password
  A->>S: POST reset/consume
  S-->>A: Verified email
  A->>L: Update local password hash
```

## API reference

All authentication paths use the prefix `/api/auth`.

| Method | Path | Purpose |
|---|---|---|
| GET | /api/health (outside auth prefix) | Service health |
| POST | /send-verification | Request email confirmation |
| GET | /verify-email | Display confirmation form |
| POST | /verify-email | Confirm one-time token |
| POST | /verification-status | Check status using request ID and client secret |
| POST | /reset/request | Request OTP if eligible |
| POST | /reset/verify | Exchange valid OTP for reset grant |
| POST | /reset/consume | Consume grant and return verified email |

## Deployment
The demonstrated deployment uses Azure Ubuntu 24.04, Node.js, Express, Nginx reverse proxy, Let's Encrypt and systemd. The app binds to loopback port 3000; public requests use HTTPS. Environment configuration is stored outside the repository. The deployment was performed manually using SSH/SCP and npm ci; no automated CI/CD deployment is claimed.

Configuration names: NODE_ENV, PORT, VERIFICATION_BASE_URL, BREVO_API_KEY, BREVO_SENDER_EMAIL, OTP_HMAC_KEY, ALIENHUNT_DB_PATH, ALIENHUNT_ENABLE_AUTH_API. Never commit actual secrets or live database files.

## Security design and limits
- 256-bit random verification tokens and polling secrets, SHA-256 digests, 24-hour expiry.
- Six-digit OTP, HMAC-SHA256, five-minute expiry, five failed attempts, timing-safe comparison.
- Ten-minute one-use recovery grants; atomic SQLite updates and transactions.
- Per-purpose email request limits: three per email and thirty per IP per hour, sixty-second email cooldown.
- HTTPS transport, loopback binding, Nginx throttling, restricted request size and disabled Android backup.
- Local password validation remains vulnerable to device/client tampering. No central account authority, server-issued login sessions or synchronized game state exists.
- Generic recovery responses reduce account disclosure but do not constitute a formal security audit. Public email endpoints need further abuse controls before production use.

## Validation scope
The owner reported successful installation and operation on a physical Android phone. Screenshots show gameplay, recovery email delivery and the password-changed notification. A successful health response was reported from the phone. Concurrent load, cross-device accounts and production security have not been validated.

The displayed in-app terms should be updated before wider distribution: email verification and recovery involve server-side processing and a third-party email provider. No legal compliance claim is made.

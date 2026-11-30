# AlienHunt — Authentication and recovery update (historical development notes)

> Historical documentation for the original local development patch, before deployment to Azure. For the current cloud-connected version, see [project overview](README.md) and [architecture](docs/ARCHITECTURE.md).

This patch was **not a complete Android project**. It contained only files to add or replace, based on the supplied source code. The game scenario, map and game logic were left unchanged. The ZIP intentionally excluded `backend/.env`, `backend/data/` and `backend/node_modules/`.

## Before applying the original patch

1. Back up the AlienHunt project or create a Git commit.
2. Close the app and stop the backend with Ctrl+C.
3. **Do not delete the existing .env, data/verification.db or teammates' files.**
4. Merge the supplied backend directory into the existing backend, overwriting individual files rather than deleting the directory.
5. Merge the supplied app directory into the Android project without touching unrelated game files.
6. The manifest and three layouts were based on the earlier supplied project version. Integrate changes manually if teammates have modified them since.

## Local backend configuration

The historical local .env configuration used the following placeholders:

```dotenv
NODE_ENV=development
PORT=3000
VERIFICATION_BASE_URL=http://localhost:3000
BREVO_API_KEY=your-own-secret
BREVO_SENDER_EMAIL=your-verified-sender
OTP_HMAC_KEY=64-random-hex-characters
```

Generate a random HMAC key. Use HTTPS and centralized account management for a production system. Rotate any email-service key previously shared in a development archive. Never publish actual secrets.

## Running the local backend — PowerShell

From AlienHunt/backend:

```powershell
npm.cmd install
node --check server.js
node --check src/routes/verificationRoutes.js
node tests/authService.test.js
node --env-file=.env server.js
```

The expected test output begins with PASS:. This test does not send real emails. Keep the server process running. These are historical commands; check that the referenced test exists in your checkout.

## Android emulator (historical configuration)

Sync and build in Android Studio. The original AuthApi.java used http://10.0.2.2:3000 for the emulator on the same host computer. Open localhost email links in the Windows browser. The debug manifest permitted HTTP only in debug builds. Physical devices require a reachable HTTPS backend and appropriate base URL. The current Azure-connected version supersedes this local address.

## Manual validation checklist

1. Register with your own email and a password of at least eight characters.
2. Receive the Brevo email, open the link and explicitly confirm verification.
3. Log in using the same credentials. Android checks requestId and clientSecret, activates the local account and opens TerminosActivity.
4. Request password recovery using a verified email; the six-digit code must arrive by email, not in a toast.
5. Enter the code, save a new password and log in with it.
6. Invalid codes, exhausted attempts (five), expired codes and already consumed grants must be rejected.
7. More than three email requests per hour for the same address, or a repeated request within 60 seconds, should return HTTP 429.

This is a checklist, not a claim that every test has passed.

## Architecture limitations

- Android automatic backup is disabled using android:allowBackup=false.
- Accounts and password hashes are stored in the device's SQLite database. Cross-device recovery, account synchronization and true multiplayer authentication are unsupported.
- A requestId alone cannot activate an account: verification polling requires clientSecret.
- The new password is not sent to the backend. A one-time server grant authorizes updating the local SQLite database.
- Client or database tampering can bypass local login. Production authentication requires server-owned accounts, passwords and sessions.
- If the grant is consumed but the local update fails, a new OTP must be requested.
- The v2 Android account database deliberately deletes v1 accounts, including seeded users and plaintext passwords. Back up necessary data before upgrading.
- Only login, registration and recovery screens were localized in this patch. Other team screens require separate localization.
- Language follows system/application locale; no settings-based language selector was implemented.
- The original patch targeted development use, not a production public API. The later Azure demo does not remove these architectural limitations.

## Source structure

| File | Responsibility |
|---|---|
| backend/src/routes/verificationRoutes.js | Link confirmation, registration requests, status, OTP and grant consumption |
| backend/src/services/otpService.js | HMAC, five-minute OTP, five attempts, ten-minute single-use grant |
| backend/src/services/emailVerificationService.js | 24-hour token and private polling secret |
| backend/src/services/rateLimitService.js | Email throttling |
| backend/src/templates/renderResetEmail.js | Multilingual recovery email |
| app/src/main/java/com/example/alienhunt/AuthApi.java | Background networking |
| app/src/main/java/database/DBHelper.java | SQLite v2 and removal of seeded users |
| app/src/main/java/database/UserManager.java | Password hashing, account verification and password updates |

**Never commit .env files, credentials or sensitive data to GitHub.**

[Español](DEVELOPMENT_ES.md) · [Project overview](README.md)

# AlienHunt — Visual walkthrough

Real screenshots from a physical Android device. Personal identifiers and the recovery code have been covered with opaque redactions. Screens are arranged in a representative user journey; they do not represent a single continuous recording. No registration-confirmation email screenshot was supplied.

## 1. Installation and account access

### 01. Installed Android application

The launcher icon confirms installation on a physical Android device.

<img src="screenshots/01-installed-app.webp" alt="Installed Android application" width="280">

### 02. Login

The user enters locally validated credentials. Email verification status is checked through the cloud backend when needed.

<img src="screenshots/02-login.webp" alt="Login" width="300">

### 03. Registration

The registration form collects an email address, password and confirmation, with acceptance of terms. An email confirmation link is required before account activation.

<img src="screenshots/03-registration.webp" alt="Registration" width="300">

### 04. Terms and conditions

The app displays its current educational-use terms. These require revision before wider distribution to reflect cloud email processing.

<img src="screenshots/04-terms.webp" alt="Terms and conditions" width="300">

### 05. Main menu

A returning user can enter the game or log out.

<img src="screenshots/05-main-menu.webp" alt="Main menu" width="300">

### 06. Active player profile

The local profile displays a chosen avatar and player name, with options to play or change profile.

<img src="screenshots/06-profile.webp" alt="Active player profile" width="300">

## 2. Gameplay and social deduction

### 07. Mission briefing

Find the hidden alien among the simulated station characters by observing, interviewing and voting.

<img src="screenshots/07-mission.webp" alt="Mission briefing" width="720">

### 08. Interactive station map

Room navigation and colored player markers visualize the local simulation.

<img src="screenshots/08-station-map.webp" alt="Interactive station map" width="720">

### 09. Room visibility

The player sees nearby characters as the simulation advances; information is intentionally incomplete.

<img src="screenshots/09-room-visibility.webp" alt="Room visibility" width="720">

### 10. Select a witness

Choose a nearby NPC to interview.

<img src="screenshots/10-select-witness.webp" alt="Select a witness" width="720">

### 11. Ask a question

Ask about recent locations, sightings or suspicions.

<img src="screenshots/11-question-witness.webp" alt="Ask a question" width="720">

### 12. Witness response

The game returns an NPC statement and records it in the notebook.

<img src="screenshots/12-witness-response.webp" alt="Witness response" width="720">

### 13. Emergency meeting

Review the discussion log and question or vote for surviving characters.

<img src="screenshots/13-emergency-meeting.webp" alt="Emergency meeting" width="720">

### 14. Meeting interrogation

Question a character during a meeting before making a decision.

<img src="screenshots/14-meeting-question.webp" alt="Meeting interrogation" width="720">

### 15. Evidence notebook

Review last sightings and collected statements to support deduction.

<img src="screenshots/15-evidence-notebook.webp" alt="Evidence notebook" width="720">

### 16. Voting results

The simulation presents the human and NPC votes, including skipped votes.

<img src="screenshots/16-voting-result.webp" alt="Voting results" width="720">

### 17. Exit confirmation

The app warns the player that leaving will discard the current local match progress.

<img src="screenshots/17-exit-match.webp" alt="Exit confirmation" width="720">

## 3. Password recovery over the Azure backend

### 18. Password recovery request

The app displays a generic response and requests a six-digit code to avoid disclosing eligibility.

<img src="screenshots/18-recovery-request.webp" alt="Password recovery request" width="300">

### 19. Recovery email

A transactional email delivers a short-lived OTP. The actual code is permanently redacted.

<img src="screenshots/19-recovery-email.webp" alt="Recovery email" width="300">

### 20. New password

After successful verification, the user enters and confirms a replacement password; the local hash is updated.

<img src="screenshots/20-new-password.webp" alt="New password" width="300">

### 21. Successful password change

The login screen displays a password-changed confirmation.

<img src="screenshots/21-recovery-success.webp" alt="Successful password change" width="300">

---
[Back to project overview](../README.md) · [Architecture and API](ARCHITECTURE.md)

# EventHub

EventHub is a student event management and reservation application. Students can discover events, search and sort the listing, view event details, and make or cancel reservations. Organizers can publish events using the local demonstration session.

## Technologies

- Angular 22 with standalone components and Angular Router
- TypeScript 6
- Angular Signals for shared state
- Reactive Forms and built-in/custom validators
- Angular control flow and custom pipes
- CSS

## Installation and commands

Requirements: Node.js and npm compatible with the Angular CLI dependencies in `package.json`.

npm install
npm start

## Execution

Open `http://localhost:4200/`. The root URL redirects to `/evenements`.

npm run start
or
ng serve --open
Open `http://localhost:4200/`. The root URL redirects to `/evenements`.


## Demonstration accounts

Authentication is simulated locally. These accounts are for demonstration only; there is no backend authentication.

| Role | Email | Password |
| --- | --- | --- |
| Student | `etudiant@iset.tn` | `etudiant123` |
| Organizer | `club@iset.tn` | `club123` |

## Application features

- Browse eight initial events across workshops, conferences, competitions, and outings.
- Search event titles and club names; filter by category; sort by date or available places.
- View event details, capacity progress, and availability messages.
- Reserve available events with validated name, phone, place count, and rules acceptance.
- View and cancel the connected user's reservations; cancellation releases event capacity.
- Sign in and out using the demonstration accounts.
- Restrict reservations and personal reservations to connected users; restrict event creation to organizers.
- Create events with validated fields and navigate to the new event's details.
- Show a not-found page for unknown routes.
- Keep favorites in the listing page while the listing page remains mounted. Favorites reset when the listing is recreated or the app is reloaded.

## Completed requirements

1. Event listing:** list the initial events and show an empty state when no events match.
2. Event search:** search by title or club name without case sensitivity.
3. Category and sorting controls:** combine category selection with search and sort by date or availability.
4. Event details:** show event information, capacity progress, and availability.
5. Local session:** sign in and out with the two demonstration accounts.
6. Reservations:** validate and create a reservation for an available event; prevent duplicate reservations.
7. My reservations:** show the connected user's reservations and allow cancellation with capacity release.
8. Organizer event creation:** validate and publish a future event with a generated ID.
9. Navigation and access rules:** route through the app, preserve the login return URL, protect user/organizer pages, and show a 404 page.


## Project structure

```text
src/app/
├── app.ts, app.html, app.css
├── app.config.ts, app.routes.ts
├── composants/       # Header, footer, reusable event card
├── donnees/          # Initial event data
├── guards/           # Authentication and organizer route guards
├── modeles/          # Event, reservation, user, and category types
├── pages/            # Listing, details, reservation, login, organizer, etc.
├── pipes/            # Event filter, sort, and availability pipes
├── services/         # Events, reservations, and session state
└── validateurs/      # Form validators

docs/screenshots/     # screenshots
```

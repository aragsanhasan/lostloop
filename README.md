# LostLoop

A campus lost-and-found that matches reports for you.

## Problem
Lost items sit in boxes because owners and finders never connect.

## What makes it smart
Compares every lost report with found reports by category, color and place.

## Run
```
npm start
```
Open http://localhost:3000. No dependencies to install (Node 20+).

```
npm test
```

## Structure
- `src/server` – HTTP API, validation, JSON storage
- `src/shared` – domain logic (the part worth showing judges)
- `src/client` – single-page UI

## API
| Method | Path | Does |
| --- | --- | --- |
| GET | /api/meta | field definitions |
| GET | /api/items | list with scores |
| POST | /api/items | create |
| PUT | /api/items/:id | update |
| DELETE | /api/items/:id | remove |
| GET | /api/insights | summary |

## Demo limits
No login or access control, so run it locally. Sample data is made up.

## Ideas to build next
- Photo upload
- Private claim questions to stop false claims
- Email when a match appears

# Angular Testing with Jasmine and Karma

**Student:** Mikayla Dickerson  
**Project:** `angular-testing`

## Overview
This project follows the ECPI Guided Practice for Angular Testing with Jasmine and Karma. It creates an Angular employee directory and demonstrates test-driven development by writing service tests for retrieving all users and finding one user by ID.

## Application features
- Angular routing sends the root path to `HomeComponent`.
- `UsersService` provides four sample employee records.
- The home page displays each employee's name, role, and favorite character.
- Jasmine specifications cover component creation, service creation, retrieving a collection, and retrieving one user.
- Karma is configured as the test runner.

## Employee records
| ID | Name | Role | Favorite character |
|---|---|---|---|
| 1 | Jane | Designer | Blastoise |
| 2 | Bob | Developer | Charizard |
| 3 | Jim | Developer | Venusaur |
| 4 | Adam | Designer | Yoshi |

## Requirements
- Node.js 18.13.x or 20.9.x and later within the Node 20 major line (Angular 17 supported versions)
- npm 9 or later
- Angular CLI 17
- Google Chrome for browser-based Karma testing

## Setup and run
```bash
npm install
npm start
```
Open `http://localhost:4200` to view the employee directory.

## Run the tests
```bash
npm test
```
The project includes five Jasmine specifications across the AppComponent, HomeComponent, and UsersService test files. Karma launches ChromeHeadless when using the npm test script.

## Project structure
```text
angular-testing/
├── screenshots/
├── src/
│   └── app/
│       ├── home/
│       └── services/users/
├── angular.json
├── karma.conf.js
├── package.json
└── README.md
```

## Screenshots
The screenshots folder contains visual reference captures for the employee directory and the expected Karma test-results layout at the tutorial checkpoints. These are presentation previews, not output captured from a completed local Angular/Karma run. Replace them with screenshots from your own `ng serve` and `ng test` sessions before submitting them as execution evidence.

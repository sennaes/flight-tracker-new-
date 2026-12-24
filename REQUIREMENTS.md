# Flight Tracker — Requirements Specification

## 1. Project Overview

**Project Name:** Flight Tracker

**Project Type:** Web Application

**Frontend Technology:** React + TypeScript + Vite

**Backend Technology:** Node.js + Express + TypeScript

**Architecture:** Modular Monolith

**Project Goal:**

To develop a clean, accessible and user-friendly flight tracking platform that allows travellers and people tracking friends or family members to search for flights, monitor flight statuses, view flight information and follow aircraft journeys.

The application will provide a simple experience inspired by modern flight tracking interfaces while maintaining its own visual identity.

## 2. Problem Statement

Travellers and people waiting for arriving passengers need a convenient way to access accurate and understandable flight information.

Existing flight tracking experiences can sometimes present complex interfaces or require users to navigate multiple sources to find the information they need.

Flight Tracker aims to simplify this experience by providing a centralised platform where users can search for flights, view their latest available information and follow their journeys without mandatory account registration.

## 3. Stakeholder Analysis

| Stakeholder | Needs and expectations |
|---|---|
| Travellers | Search flights and check journey information |
| Friends and family | Follow flights and check arrival information |
| Aviation data providers | Supply flight information through external APIs |
| Development team | Maintain, test and improve the application |

## 4. User Stories and Acceptance Criteria

### US-01: Search by Flight Number

As a traveller, I want to search by flight number so that I can find my flight.

**Acceptance Criteria:**

- AC-01.1: The user can enter a flight number.
- AC-01.2: The system must reject an empty search input.
- AC-01.3: The system must search using the supplied flight number.
- AC-01.4: The system must display matching flight results when available.
- AC-01.5: If no matching flights are found, the system must display a clear "No flights found" message.
- AC-01.6: If the flight data provider is unavailable, the system must display an appropriate error message instead of showing a no-results message.

### US-02: Search by Route

As a traveller, I want to search for flights between two airports so that I can find relevant journeys.

**Acceptance Criteria:**

- AC-02.1: The user must be able to specify a departure airport.
- AC-02.2: The user must be able to specify an arrival airport.
- AC-02.3: The system must support airport names and airport codes where available.
- AC-02.4: The system must display matching flights for the selected route when available.
- AC-02.5: Search results must display relevant flight information.
- AC-02.6: The system must provide appropriate feedback when no matching flights are found.
- AC-02.7: The system must validate that the departure and arrival airports have been provided.

### US-03: View Flight Details

As a user, I want to view detailed flight information so that I can understand the journey.

**Acceptance Criteria:**

- AC-03.1: The system must display the flight number and airline when available.
- AC-03.2: The system must display the departure and arrival airports.
- AC-03.3: The system must display available scheduled, estimated and actual departure and arrival times.
- AC-03.4: The system must display the latest available flight status.
- AC-03.5: The system must display available gate and terminal information.
- AC-03.6: The system must clearly distinguish unavailable information from information that has not been provided.
- AC-03.7: The system must display the latest available data update time.

### US-04: Track Flight Status

As a user, I want to see the latest available flight status so that I can check for delays, cancellations and other updates.

**Acceptance Criteria:**

- AC-04.1: The system must display the latest available flight status.
- AC-04.2: The system must distinguish between relevant statuses such as scheduled, active, landed, delayed and cancelled when supported by the data provider.
- AC-04.3: The system must display estimated and actual times when available.
- AC-04.4: The system must not present outdated information as live information.
- AC-04.5: The system must indicate when the latest flight information was retrieved.
- AC-04.6: The system must handle missing or unavailable status information appropriately.

### US-05: View Flight Map

As a user, I want to view a flight's journey on a map so that I can understand its route and, when available, its current aircraft position.

**Acceptance Criteria:**

- AC-05.1: The system must display the departure and arrival airports.
- AC-05.2: When live aircraft position data is available, the system must display the reported aircraft position on the map.
- AC-05.3: When live aircraft position data is unavailable, the system must display a route connecting the departure and arrival airports.
- AC-05.4: The system must clearly distinguish a planned route from a live aircraft position.
- AC-05.5: The system must indicate when live tracking information is unavailable.

### US-06: Save Flights

As a guest user, I want to save flights locally so that I can revisit them later on the same device.

**Acceptance Criteria:**

- AC-06.1: Users must be able to save a flight.
- AC-06.2: Users must be able to view their saved flights.
- AC-06.3: Users must be able to remove saved flights.
- AC-06.4: Saved flights must persist across browser sessions on the same device and browser.
- AC-06.5: The system must prevent duplicate saved entries for the same flight journey.
- AC-06.6: The system must not require registration or login to save flights.

### US-07: Share Flights

As a user, I want to share a flight link so that friends and family can view its information without registering.

**Acceptance Criteria:**

- AC-07.1: Users must be able to generate or copy a shareable link for a flight.
- AC-07.2: Anyone with a valid shared link must be able to view the corresponding flight information without registering.
- AC-07.3: Shared links must identify the correct flight journey, including its departure date where necessary.
- AC-07.4: Shared flight information must display the latest available data from the provider.
- AC-07.5: Invalid or unavailable shared flight links must display an appropriate message.
- AC-07.6: Sharing a flight must not expose private API credentials or personal user information.

**MVP Scope:**

- Sharing uses a URL containing the flight identifier and necessary journey information.
- Shared links provide read-only access to flight information.
- No user accounts or cross-device synchronisation are required.

### US-08: Search by Airport and Airline

As a user, I want to search by airport or airline so that I can find relevant flights without knowing their flight numbers.

**Acceptance Criteria:**

- AC-08.1: Users must be able to search for flights associated with a specific airport.
- AC-08.2: Users must be able to search for flights associated with a specific airline.
- AC-08.3: Airport searches must support airport names and airport codes where available.
- AC-08.4: Airline searches must support airline names and airline codes where available.
- AC-08.5: Users must be able to distinguish between departing and arriving flights at an airport.
- AC-08.6: Search results must display relevant flight information, including flight number, airline, departure airport, arrival airport and available flight status.
- AC-08.7: The system must handle empty searches, unavailable data and searches with no matching results appropriately.

### US-09: Flight Dates and Timezone Handling

As a user, I want flight dates and times to be displayed accurately in the relevant airport timezones so that I can understand when a flight departs and arrives.

**Acceptance Criteria:**

- AC-09.1: Each flight must be associated with its departure date.
- AC-09.2: Departure times must be displayed in the departure airport's local timezone.
- AC-09.3: Arrival times must be displayed in the arrival airport's local timezone.
- AC-09.4: The system must distinguish scheduled, estimated and actual flight times.
- AC-09.5: The system must handle timezone differences and daylight saving time correctly.
- AC-09.6: The system must clearly indicate the arrival date, including when a flight arrives on a different calendar day.
- AC-09.7: The system must not require precise user location access to display flight times.

**Technical Considerations:**

- Store flight event timestamps in UTC where available.
- Use IANA timezone identifiers for airport locations.
- Convert timestamps for display rather than manually adding fixed UTC offsets.
- Display the latest available flight data update time.

**MVP Scope:**

- All departure times use the departure airport's local timezone.
- All arrival times use the arrival airport's local timezone.
- Users cannot manually change the timezone display in the MVP.

### US-10: Flight Data Availability and Error Handling

As a user, I want to be informed when flight information is missing, delayed or unavailable so that I can understand the reliability of the information displayed.

**Acceptance Criteria:**

- AC-10.1: The system must display an appropriate message when no matching flights are found.
- AC-10.2: The system must distinguish between no matching flights and an unavailable data provider.
- AC-10.3: The system must indicate when live aircraft position data is unavailable.
- AC-10.4: The system must display the latest available data update time.
- AC-10.5: The system must not present outdated flight information as live information.
- AC-10.6: The system must handle API errors without crashing the application.
- AC-10.7: When multiple flights match a search, the system must display enough information to help users identify the correct flight.

### US-11: Save and Manage Flights

As a guest user, I want to save and manage flights so that I can quickly revisit flights I am interested in without creating an account.

**Acceptance Criteria:**

- AC-11.1: Users must be able to save a flight from its details page or search results.
- AC-11.2: Users must be able to view their saved flights.
- AC-11.3: Users must be able to remove flights from their saved list.
- AC-11.4: Saved flights must persist across browser sessions on the same device and browser.
- AC-11.5: The system must prevent duplicate saved entries for the same flight journey.
- AC-11.6: Saved flight information must be refreshed when the user revisits a saved flight, subject to data provider availability.
- AC-11.7: The system must not require user registration or login to save flights.

**Technical Considerations:**

- Use browser-based local storage for the MVP.
- Saved flights are specific to the browser and device.
- Clearing browser storage may remove saved flights.
- Private aviation API credentials must be stored securely on the backend and must never be exposed in frontend code or browser storage.
- API credentials and other secrets must not be committed to the Git repository.

### US-12: Share Flights

As a user, I want to share a flight through a link so that friends and family can view its information without creating an account.

**Acceptance Criteria:**

- AC-12.1: Users must be able to generate or copy a shareable link for a flight.
- AC-12.2: Anyone with a valid shared link must be able to view the corresponding flight information without registering.
- AC-12.3: Shared links must identify the correct flight journey, including its departure date where necessary.
- AC-12.4: Shared flight information must display the latest available data from the provider.
- AC-12.5: Invalid or unavailable shared flight links must display an appropriate message.
- AC-12.6: Sharing a flight must not expose private API credentials or personal user information.

**MVP Scope:**

- Sharing uses a URL containing the flight identifier and necessary journey information.
- Shared links provide read-only access to flight information.
- No user accounts or cross-device synchronisation are required.

### US-13: Search by Airport and Airline

As a user, I want to search for flights by airport or airline so that I can find relevant flights without knowing their flight numbers.

**Acceptance Criteria:**

- AC-13.1: Users must be able to search for flights associated with a specific airport.
- AC-13.2: Users must be able to search for flights associated with a specific airline.
- AC-13.3: Airport searches must support airport names and airport codes where available.
- AC-13.4: Airline searches must support airline names and airline codes where available.
- AC-13.5: Users must be able to distinguish between departing and arriving flights at an airport.
- AC-13.6: Search results must display relevant flight information, including flight number, airline, departure airport, arrival airport and available flight status.
- AC-13.7: The system must handle empty searches, unavailable data and searches with no matching results appropriately.

## 5. Functional Requirements Summary

The system must provide the following core capabilities:

1. Search for flights by flight number.
2. Search for flights by departure and arrival airports.
3. Search for flights by airport and airline.
4. View detailed flight information.
5. Track available flight statuses.
6. Display live aircraft positions when supported and available.
7. Display the planned airport-to-airport route when live position data is unavailable.
8. Display flight times in the relevant airport local timezones.
9. Save, view and remove saved flights locally.
10. Generate and open shareable flight links.
11. Handle loading, empty, error and unavailable-data states.

## 6. Non-Functional Requirements

### 6.1 Performance

- NFR-01: The application should provide immediate visual feedback when a user starts a search.
- NFR-02: The application should display loading indicators while waiting for flight data.
- NFR-03: The application should avoid unnecessary API requests.
- NFR-04: The application should remain responsive while flight data is being retrieved.
- NFR-05: The application should handle slow API responses gracefully without freezing the interface.

### 6.2 Reliability

- NFR-06: The application must handle external API failures without crashing.
- NFR-07: The application must distinguish between unavailable data, missing data and failed requests.
- NFR-08: The application must not display stale information as if it were current.
- NFR-09: The application should provide a way for users to retry failed requests.
- NFR-10: The application should remain usable when live aircraft position data is unavailable.
- NFR-11: The application must handle unexpected or incomplete API responses safely.

### 6.3 Security

- NFR-12: Private aviation API credentials must never be exposed in frontend code or browser storage.
- NFR-13: API credentials must be stored securely on the backend using environment variables.
- NFR-14: Secret files containing API credentials must be excluded from version control.
- NFR-15: The backend must validate and sanitise user inputs before processing requests.
- NFR-16: The application must use HTTPS when deployed.
- NFR-17: The application must not collect unnecessary personal information from users.
- NFR-18: Shared flight links must not expose private user information or API credentials.

### 6.4 Usability and Accessibility

- NFR-19: The application must provide a clean, consistent and intuitive user interface.
- NFR-20: Users must be able to search for flights without creating an account.
- NFR-21: Flight statuses must use clear text labels rather than relying on colours alone.
- NFR-22: The application must provide clear loading, empty and error states.
- NFR-23: The application must be optimised for common laptop and desktop screen sizes. Dedicated mobile optimisation is outside the MVP scope.
- NFR-24: Interactive elements must be accessible using a keyboard.
- NFR-25: Text and interface elements must maintain sufficient visual contrast for readability.
- NFR-26: Important flight information must be easy to identify and understand.
- NFR-27: The application architecture should allow responsive mobile support to be introduced in a future release without requiring major structural changes.

### 6.5 Maintainability

- NFR-28: The application must use a consistent project structure and coding conventions.
- NFR-29: The codebase must separate responsibilities between UI components, business logic and data access.
- NFR-30: The application should avoid unnecessary code duplication.
- NFR-31: The application should use clear and meaningful names for files, functions and variables.
- NFR-32: The architecture should allow aviation data providers to be replaced or modified without requiring major changes to unrelated frontend components.
- NFR-33: Important architectural decisions and setup instructions must be documented.

### 6.6 Testability

- NFR-34: Important business logic must be testable independently of the user interface.
- NFR-35: Flight search functionality must be tested with valid and invalid inputs.
- NFR-36: The application must be tested for loading, empty, success and error states.
- NFR-37: Flight data processing and timezone conversion must be tested with representative scenarios.
- NFR-38: Important user workflows must be covered by appropriate tests.
- NFR-39: Automated tests should be runnable through documented project commands.

## 7. Technical Constraints and Considerations

### 7.1 Frontend

- React with TypeScript.
- Vite as the frontend development and build tool.
- Desktop-first design.
- Browser local storage for saved flights.

### 7.2 Backend

- Node.js runtime.
- Express framework.
- TypeScript.
- Modular monolith architecture.
- Backend API endpoints to communicate with the frontend.
- Dedicated service layer for external aviation data access.

### 7.3 Aviation Data Provider

- The application will rely on an external aviation data provider.
- The provider must be evaluated before implementation.
- Evaluation criteria must include flight schedule coverage, flight status availability, live aircraft position availability, airport and airline search support, API limits, licensing and cost.
- The provider must offer a suitable option within the project's budget.
- The application must not assume that every provider supplies every required type of flight information.

### 7.4 Data and Credentials

- Private API credentials must remain on the backend.
- Local development secrets must be stored in environment variables.
- Environment files containing secrets must be excluded from Git.
- The frontend must communicate with the backend rather than directly accessing private aviation API credentials.

### 7.5 Saved Flights

- Saved flights will use browser local storage in the MVP.
- Saved flights will not synchronise across devices.
- No user account or cloud database is required for saving flights in the MVP.

## 8. MVP Scope

### 8.1 Included in the MVP

The first release will include:

- Search flights by flight number.
- Search flights by route.
- Search flights by airport and airline.
- View flight details and available flight statuses.
- Display live aircraft positions when data is available.
- Display an airport-to-airport route when live position data is unavailable.
- Display departure and arrival times in their respective airport local timezones.
- Save and manage multiple flights using browser local storage.
- Share flights using read-only shareable links.
- Handle loading, empty, error and unavailable-data states.
- Provide a desktop-first user interface optimised for laptop and desktop screens.

### 8.2 Excluded from the MVP

The following features are reserved for future releases:

- User registration and authentication.
- Cloud-based saved-flight synchronisation.
- Dedicated mobile optimisation.
- User-selectable timezone display.
- Flight status notifications.
- Advanced flight map functionality.

### 8.3 MVP Constraints

- Users can access core functionality without registering.
- Saved flights are stored locally on the user's device and browser.
- Shared links do not require authentication.
- Live tracking availability depends on the selected aviation data provider.
- The application must not imply that an estimated or unavailable aircraft position is a confirmed live position.

## 9. Future Enhancements

Potential features for future releases include:

- User registration and authentication.
- Cloud-based saved-flight synchronisation across devices.
- Dedicated mobile-responsive experience.
- Flight status notifications.
- User-selectable timezone display.
- Advanced flight map visualisation.
- Additional flight information and aviation data integrations.

These features are not commitments for the MVP and will be considered based on user needs and available resources.

## 10. Project Success Criteria

The MVP will be considered successful when:

- Users can search for flights using the supported search methods.
- Users can view relevant flight details and available statuses.
- The map accurately distinguishes live aircraft position from the planned route.
- Departure and arrival times are displayed in the correct airport timezones.
- Users can save, revisit and remove flights without registering.
- Users can share flight links that display the correct flight journey.
- The application handles unavailable data and API errors gracefully.
- The codebase follows the agreed architecture and can be maintained and extended.
- Important functionality is supported by automated tests.

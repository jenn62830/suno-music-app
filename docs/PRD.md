# Product Requirements Document (PRD)

## 1. Executive Summary
**Product Name:** FitTrack (Working Title)
**Product Description:** A comprehensive fitness tracking and workout planning web application built with React and Node.js. It leverages the public ExerciseDB API to provide users with an extensive library of exercises, complete with metadata and visual assets. The app allows users to create personalized workout routines, track their progress over time, and discover new exercises based on their fitness goals.
**Target Audience:** Fitness enthusiasts of all levels (beginners to advanced) looking for a reliable, data-rich tool to manage their workouts and track their health journey.

## 2. Product Vision & Goals
*   **Vision:** To empower users to achieve their fitness goals by providing an intuitive, data-driven platform that simplifies workout creation and tracks progress effectively.
*   **Goals:**
    *   Provide a seamless user experience for discovering and organizing exercises.
    *   Enable users to build customized workout routines leveraging the ExerciseDB API.
    *   Offer robust tracking mechanics to monitor workout completion and volume (sets, reps, weight).
    *   Deliver a responsive, scalable front-end built in React.

## 3. Tech Stack
*   **Frontend Environment:** React (e.g., via Create React App or Vite)
*   **Core Runtime:** Node.js (used for frontend tooling, routing, server-side functions, or a lightweight backend)
*   **Data Source / External API:** [ExerciseDB API](https://exercisedb.dev/) (Provides 11,000+ structured exercises with GIFs, target muscles, body parts, and equipment requirements).
*   **Styling:** CSS3 or a utility-first framework like Tailwind CSS, focusing on an **Apple-style design system** characterized by clean lines, fluid animations, subtle glassmorphism, and native-feeling mobile components.
*   **State Management:** React Context API or Redux (depending on application state complexity).

## 4. Features & Functionality

### 4.1 Exercise Library (Powered by ExerciseDB)
*   **Search & Filter:** Users can search the extensive ExerciseDB database by:
    *   Target Muscle Group (e.g., chest, triceps, lats).
    *   Body Part (e.g., upper body, lower body, core).
    *   Equipment Required (e.g., barbell, dumbbell, bodyweight, cable).
    *   Exercise Name.
*   **Exercise Detail View:** Selecting an exercise displays its detailed metadata, including:
    *   Name and description/instructions.
    *   Target primary and secondary muscles.
    *   Required equipment.
    *   Visual demonstration (GIF provided by the API).

### 4.2 Workout Planning & Routine Management
*   **Custom Routine Builder:** Users can create custom workout routines (e.g., "Leg Day", "Push Day", "Home HIIT").
*   **Add Exercises to Routines:** Users can select exercises from the library and add them to their specific routines.
*   **Configure Sets & Reps:** For each exercise in a routine, users can set target sets, reps, and baseline weight goals.

### 4.3 Workout Tracking & Execution
*   **Start Workout Mode:** Users can initiate a defined routine. The UI transitions to an active, distraction-free tracking mode.
*   **Log Sets dynamically:** Users log completed sets, recording actual reps performed and weight used.
*   **Rest Timer:** Built-in timer between sets with audible/visual alerts.
*   **Workout Summary:** Upon completion, users receive a summary of the workout (duration, total volume lifted, records broken).

### 4.4 Dashboard & Progress Monitoring
*   **Activity History:** A calendar or chronological list view of completed workouts.
*   **Progress Charts:** Visual representation of volume over time for specific exercises (e.g., bench press strength progression).
*   **Personal Bests:** System automatically tracks and highlights new 1-rep maxes or volume PRs (Personal Records).

### 4.5 Theme & Appearance Preferences
*   **Apple-Style Aesthetics:** The entire UI should heavily draw from Apple's human interface guidelines, emphasizing clear typography (e.g., San Francisco or Inter fonts), soft shadows, rounded corners, and generous whitespace.
*   **Light/Dark Mode Toggle:** A persistent toggle button available in the navigation or settings to switch between a Light Theme and a Dark Theme. The application must **default to the Light Theme** to align with the desired clean aesthetic.
## 5. User Stories

### User Onboarding & Navigation
*   *As a new user, I want to see a clear dashboard so that I can easily navigate to the exercise library, my routines, or my past workouts.*
*   *As a user, I want the application to be responsive so that I can use it comfortably on my mobile phone at the gym.*
*   *As a user, I want to toggle between a clean Light Theme and a Dark Theme so that my app matches my current environment, with the default matching my preference for an Apple-style light theme.*
### Exercise Discovery (API Integration)
*   *As a user, I want to search for exercises by target muscle group so I can find new ways to train a specific area.*
*   *As a visual learner, I want to see a GIF demonstration of an exercise so that I can understand the proper form.*
*   *As a home-gym owner, I want to filter exercises by available equipment (e.g., "dumbbells only") so that I can plan an appropriate workout.*

### Workout Creation & Execution
*   *As a user, I want to create a named routine (e.g., "Upper Body Strength") and easily add various API-sourced exercises to it.*
*   *As a user, I want to log my sets, reps, and weights during a workout so that I can track what I accomplished in real-time.*
*   *As a user, I want a rest timer to start automatically after I complete a set, so I stay on schedule.*

### Tracking Progress
*   *As a user, I want to view my workout history to see what days I exercised last week.*
*   *As a data-driven user, I want to see a chart of my strength progress on major compound lifts, so I can stay motivated.*

## 6. Technical Requirements & API Integration Specifications

### 6.1 Data Architecture (ExerciseDB API)
*   **API Authentication:** The app must securely store and append the API key (e.g., RapidAPI key) to request headers for authenticating ExerciseDB queries.
*   **Endpoints to Consume:**
    *   `GET /exercises`: Fetch the list of exercises (implement pagination or infinite scroll on the frontend to manage the large dataset).
    *   `GET /exercises/bodyPart/{bodyPart}`: Fetch exercises mapped to specific body parts.
    *   `GET /exercises/target/{target}`: Fetch by target muscle.
    *   `GET /exercises/equipment/{equipment}`: Fetch by equipment.
    *   `GET /exercises/name/{name}`: Search via text query.
*   **Data Handling & Caching:** Implement frontend caching (e.g., React Query or SWR) or a local middleware data store. Constant API polling should be avoided since the dataset is static.

### 6.2 Application State & Storage
*   The application must reliably maintain state for:
    *   User's custom routines.
    *   History of completed workouts.
    *   The "Active Workout" session (needs robust local state/autosave to prevent data loss upon accidental page refreshes).
*   *Implementation detail:* For V1 (assuming no backend database), `localStorage` or `IndexedDB` should be utilized for persistent user data.

### 6.3 Non-Functional Requirements
*   **Performance:** API search results should render within 1-2 seconds constraint. Lazy load images and GIFs to optimize initial paint times.
*   **Responsiveness:** A mobile-first design approach is crucial, given the primary use-case will be intra-workout logging at a gym.
*   **Accessibility:** Use semantic HTML, ARIA labels for buttons (e.g., the rest timer), and ensure sufficient color contrast for use in varied gym lighting conditions.

## 7. Future Considerations (Out of Scope for Initial Version)
*   **User Authentication & Cloud Sync:** Migrating user data from Local Storage to a cloud backend (e.g., Firebase, Supabase, or custom Node.js/Express REST server) to allow multi-device syncing.
*   **Social Features:** Adding friends, sharing custom routines, and community leaderboards.
*   **Wearable Integration:** Pulling health metrics (heart rate, calories burned) from Apple Health or Garmin using platforms like the Open Wearables API.

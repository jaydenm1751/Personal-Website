# Canvas-Lite — Learning Management System Backend

**Personal project · February 2026 · Backend engineering**

*FastAPI · Python · PostgreSQL 16 · SQLAlchemy 2.0 · Alembic · Docker Compose · JWT*

## Overview

Canvas-Lite is a REST-style backend for a simplified learning management system inspired by Canvas. It models the interactions between instructors and students: creating courses, enrolling in classes, publishing assignments, uploading submissions, reviewing attempts, and recording grades.

The project focuses on backend engineering rather than frontend design. Its central challenge is not simply implementing CRUD operations, but enforcing permissions and maintaining consistent relationships across an interconnected academic workflow.

## Engineering objectives

- Build a resource-oriented HTTP API with independently authenticated requests.
- Model academic relationships in a normalized relational database.
- Enforce role-based and resource-level authorization.
- Preserve submission history while supporting grading of the latest attempt.
- Make the local development environment reproducible through containers and versioned migrations.

## System architecture

```mermaid
flowchart LR
    C[API client / Swagger UI] -->|HTTP + JWT| A[FastAPI routes]
    A --> B[Authentication and authorization dependencies]
    A --> V[Request and response validation]
    B --> D[SQLAlchemy data access]
    A --> D
    D --> P[(PostgreSQL 16)]
    A --> F[Submission file storage]
    M[Alembic migrations] --> P
```

*Conceptual architecture: boxes describe responsibilities, not necessarily separate deployed services.*

| Component | Responsibility |
|---|---|
| FastAPI | HTTP routing, dependency injection and OpenAPI documentation |
| Pydantic | Request validation and response serialization |
| JWT | Authentication without server-side login sessions |
| SQLAlchemy | ORM models, relational queries and transactions |
| PostgreSQL | Persistent relational data and integrity constraints |
| Alembic | Version-controlled schema evolution |
| Docker Compose | Local orchestration of API and database containers |
| Swagger UI | Interactive API exploration and manual validation |

The API is stateless with respect to authentication sessions: protected requests carry a bearer token, and the server resolves the caller and checks permissions independently. Persistent application data still lives in the database. Uploaded files introduce a separate storage concern that must be considered when deploying multiple API instances.

## Relational data model

```mermaid
erDiagram
    USER ||--o{ COURSE : owns
    USER ||--o{ ENROLLMENT : joins
    COURSE ||--o{ ENROLLMENT : contains
    COURSE ||--o{ ASSIGNMENT : publishes
    ASSIGNMENT ||--o{ SUBMISSION : receives
    USER ||--o{ SUBMISSION : submits
    SUBMISSION ||--o| GRADE : receives
    USER o|--o{ GRADE : records
```

*Logical ER diagram; not an exhaustive export of physical columns or foreign-key deletion rules.*

| Entity | Purpose and selected attributes |
|---|---|
| User | Identity, email, password hash and role |
| Course | Course information and `owner_user_id` |
| Enrollment | Association between `user_id` and `course_id` |
| Assignment | Course association, due date, late-submission policy and optional instructions-file reference |
| Submission | `assignment_id`, `student_id`, attempt, submission timestamp and file reference |
| Grade | `submission_id`, score, feedback, grading timestamp and optional grader reference |

Enrollment resolves the many-to-many relationship between users and courses. Submissions are separate records rather than overwritten assignment fields, allowing multiple attempts to be retained. Grades reference individual submissions so a grade remains associated with the work that was evaluated.

### Integrity and concurrency

The enrollment pair `(user_id, course_id)` is unique. An application-level duplicate check provides a useful error, while the database constraint protects integrity even when concurrent requests pass the initial check. Handling an integrity error requires rolling back the failed transaction before reusing the session.

The grade table enforces uniqueness on `submission_id`, allowing at most one grade per submission. This is distinct from the application rule that an instructor may grade only the latest attempt at the time of grading. The latter is not itself a database uniqueness constraint.

Submission lookup is supported by an index involving assignment, student and submission timestamp. No measured query-speed improvement is claimed.

## Authentication and authorization

```mermaid
sequenceDiagram
    participant U as Client
    participant A as FastAPI
    participant D as PostgreSQL
    U->>A: Login credentials
    A->>D: Look up user
    D-->>A: User and password hash
    A->>A: Verify password and issue JWT
    A-->>U: Access token
    U->>A: Protected request with bearer token
    A->>A: Validate token
    A->>D: Resolve user and resource permissions
    alt Authorized
        A->>D: Execute operation
        A-->>U: Response
    else Unauthorized
        A-->>U: Error response
    end
```

Authentication establishes identity; authorization determines what that identity may do. Passwords are hashed using bcrypt through Passlib. Dependency injection centralizes authentication and role checks, while ownership and enrollment checks protect individual resources.

| Operation | Student | Instructor |
|---|---|---|
| Create course | No | Yes |
| Enroll or drop course | Yes | Not part of student workflow |
| Create/delete assignment | No | Own course |
| View course assignments | Enrolled course | Own course |
| Submit work | Enrolled student, subject to assignment policy | No |
| View submission history | Own work | Students in authorized course |
| Record grade | No | Own course, latest attempt |
| View grade | Own submission | Authorized course |

The user model also includes a TA role; a complete independent TA permission matrix is not established by the available implementation history.

## API surface

![Actual Swagger UI during development, showing authentication, courses, enrollments and assignments](images/swagger-endpoints.png)

*Development screenshot captured from the original project conversation and cropped to remove browser chrome. It represents an earlier API snapshot, not a fresh execution of the final build.*

| Method | Route | Purpose |
|---|---|---|
| POST | `/auth/register` | Register user |
| POST | `/auth/login` | Obtain access token |
| POST | `/auth/me` | Current user in captured Swagger version |
| GET | `/courses` | List associated courses |
| POST | `/courses` | Create course |
| GET | `/courses/available` | Discover available courses |
| POST | `/enrollments/` | Enroll in course |
| DELETE | `/enrollments/{course_id}` | Drop course |
| POST | `/courses/{course_id}/assignments` | Create assignment |
| GET | `/courses/{course_id}/assignments` | List assignments |
| DELETE | `/courses/{course_id}/assignments/{assignment_id}` | Delete assignment |
| POST | `/assignments/{assignment_id}/submissions` | Upload submission |
| PUT | `/submissions/{submission_id}/grades` | Create or update grade |
| GET | `/submissions/{submission_id}/grades/me` | View own grade |
| GET | `/assignments/{assignment_id}/grades/{student_id}` | Instructor view of student grade |
| GET | `/assignments/{assignment_id}/grades` | Instructor assignment grade listing |

Submission history and latest-attempt retrieval were also developed; consult the running OpenAPI specification for their exact routes and the current method of `/auth/me`.

## Core workflows

### Course enrollment

An instructor creates a course. A student discovers available courses and requests enrollment. The API validates the student role, course existence and absence of a duplicate enrollment before persisting the association. Dropping a course removes the enrollment and returns a no-content response.

### Assignment lifecycle

Instructors create assignments within courses they own. Assignments include due dates and a late-submission policy. Students retrieve assignments for enrolled courses; the student-facing list was designed to exclude expired assignments when late submissions are disabled. Assignment instruction files are represented by an optional reference rather than a completed instructor upload workflow.

### Submission and grading

```mermaid
flowchart TD
    A[Student selects assignment] --> B{Access and deadline policy valid?}
    B -->|No| X[Reject request]
    B -->|Yes| C[Upload file and create attempt]
    C --> D[Retain submission history]
    D --> E[Instructor reviews latest attempt]
    E --> F{Instructor owns course and attempt is latest?}
    F -->|No| X
    F -->|Yes| G[Create or update grade]
    G --> H[Student retrieves own grade]
```

A submission records its attempt and timestamp instead of replacing earlier work. The grading endpoint uses PUT to create or update a grade for a submission. Repeating the same grading request does not create additional grade rows; grading timestamps may still change. If a new attempt is submitted later, a historical grade can remain attached to the earlier submission.

The instructor grade listing joins grades to submissions and filters by assignment. A separate student-specific view retrieves the latest submission and its grade. A complete roster-based gradebook including unsubmitted and ungraded students is a possible extension, not a verified feature.

## Design decisions and trade-offs

| Decision | Rationale | Trade-off |
|---|---|---|
| Relational database | Academic entities have explicit relationships and integrity requirements | Schema changes require migration discipline |
| JWT authentication | Requests can be authenticated independently | Token revocation and expiration need careful design |
| Dependency-based authorization | Reusable role checks | Resource ownership still requires explicit checks |
| Multiple submission rows | Retains attempt history | Requires deterministic latest-attempt selection |
| One grade per submission | Prevents duplicate grade records | Concurrent upserts need deliberate conflict handling |
| Docker Compose | Reproducible local environment | Not equivalent to a production deployment |
| Swagger-based testing | Fast manual feedback during development | Does not replace automated regression tests |

## Local development and deployment

```mermaid
flowchart LR
    U[Browser on host] -->|localhost:8000| A[api container]
    A -->|Compose network| D[db container]
    D --> V[(Database volume if configured)]
```

With Docker Desktop running, execute from the repository root:

```bash
docker compose up -d --build
docker compose exec api alembic upgrade head
docker compose exec api python app/db/seed.py
```

The seed command is intended for initial demo setup; verify whether it is safe to rerun against existing data. Open `http://localhost:8000/docs` to explore the API. Use `docker compose ps` and `docker compose logs api --tail 100` for diagnostics. `docker compose down` stops and removes containers; named volumes are normally retained. Avoid `down -v` unless intentionally deleting local database data.

## Validation and debugging

Development used seeded users and interactive Swagger requests to exercise role-specific workflows. Database migrations and container logs were used to investigate schema and startup problems. One migration investigation revealed that the grade table already existed and the generated change was a constraint-name correction rather than table creation.

The following is a recommended reproducible validation matrix, not a claim that an automated suite has passed:

| Scenario | Expected behavior |
|---|---|
| Missing or invalid token | Protected request rejected |
| Student creates course | Rejected |
| Instructor creates course | Course persisted |
| Student enrolls twice | Duplicate rejected |
| Student accesses unrelated course | Rejected |
| Instructor modifies another instructor's assignment | Rejected |
| Late submission when disabled | Rejected |
| Multiple valid attempts | History retained |
| Grade outdated attempt | Rejected |
| Repeat grading request | Existing grade updated, no duplicate |
| Student reads another student's grade | Rejected |
| Fresh database migration | Schema created successfully |

## Future improvements

- Add automated integration tests with isolated PostgreSQL fixtures and CI.
- Move login credentials into a request body if the current endpoint uses query parameters; restrict privileged role assignment during registration.
- Implement a complete roster-based gradebook with unsubmitted and ungraded states, plus aggregate analytics.
- Define file size/type limits, durable object storage and authenticated downloads; verify file persistence across container recreation.
- Add pagination, structured logging, health checks and production configuration management.
- Verify concurrent attempt creation and grading, including deterministic ordering and transactional safeguards.
- Document the full TA authorization policy or remove unsupported role claims.

## Reflection

Canvas-Lite demonstrates the transition from simple CRUD endpoints to a backend with interconnected resources and business rules. The main engineering lessons are that authentication is not sufficient without resource-level authorization, database constraints complement application validation, and historical records must be modeled deliberately when workflows allow repeated attempts.

The project provides a foundation for a fuller LMS, while remaining focused on API design, relational modeling, authorization and reproducible development rather than claiming production readiness.

<!-- Additional screenshots can be captured using capture-swagger.py. After reviewing them for secrets, add Markdown image links here or beside the corresponding workflow. -->

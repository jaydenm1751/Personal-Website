## Overview

Canvas-Lite is a backend for a simplified learning management system inspired by Canvas. Instructors create courses and assignments, students enroll and upload their work, and instructors grade submissions with scores and feedback. I built it to practice API design, relational data modeling, and authorization across a workflow with several related resources.

## Architecture

FastAPI exposes a REST API and generates interactive OpenAPI documentation. Protected requests use JWT bearer authentication. Role checks distinguish instructor and student actions, while course ownership and enrollment checks control access in the assignment workflow.

SQLAlchemy maps users, courses, enrollments, assignments, submissions, and grades to PostgreSQL. Alembic tracks database schema changes, and Docker Compose runs the API and database together for local development. Submission records live in PostgreSQL, and the uploaded files are stored on the local filesystem through a Compose bind mount.

![System architecture showing HTTP requests to FastAPI, authentication and validation, database access, file storage, and migrations](/images/projects/canvas-lite/diagrams/architecture.png)

## Relational data model

An instructor owns a course, and enrollment links users to courses. Each assignment belongs to a course. Submissions link a student to an assignment, with one row per attempt and at most one grade per submission.

![Entity relationship diagram showing users, courses, enrollments, assignments, submissions, and grades](/images/projects/canvas-lite/diagrams/data-model.png)

## Authentication and authorization

Login issues a JWT. The client sends it with each protected request, and the API resolves the signed-in user before checking the role required by the route. Assignment access also depends on the specific course. For example, an enrolled student can list assignments, and only the course owner can delete one.

FastAPI dependencies centralize identity and role checks. The assignment and submission routes also look up course ownership or enrollment to decide whether the caller can access a particular record.

![Sequence diagram showing login, JWT issuance, and authorization of a protected request](/images/projects/canvas-lite/diagrams/authentication.png)

## Course enrollment and assignments

An instructor creates a course and is enrolled automatically. Students can browse available courses, enroll, or drop a course. A database uniqueness constraint on the user and course pair prevents duplicate enrollments.

Instructors create assignments with due dates and a late submission policy. Enrolled students can list assignments and upload work. The student-facing list excludes expired assignments when late submissions are disabled, and the upload endpoint enforces the same deadline policy.

![Swagger UI showing authentication, course, enrollment, and assignment endpoints](/images/projects/canvas-lite/swagger-endpoints.png)

## Submission history and grading

Each upload creates a submission record with an attempt number and timestamp. Students can retrieve their submission history or their latest attempt. A grade belongs to one submission, so feedback stays attached to the work the instructor reviewed even if a student submits another attempt later.

The grading endpoint accepts only the latest attempt at the time of grading. A `PUT` request creates or updates its score and feedback, and a database constraint allows one grade per submission. Students can retrieve grades for their own submissions.

The instructor's assignment view lists existing grades by joining grades to submissions. A separate per-student endpoint looks up the latest submission and returns its grade when one exists.

![Grading workflow from assignment selection and upload through review and feedback, including branches for rejected requests](/images/projects/canvas-lite/diagrams/grading-workflow.png)

The diagram shows the intended grading policy. The current endpoint checks the instructor role and latest attempt. The course ownership check is a remaining implementation task.

![Swagger UI showing upload, latest-attempt, and submission-history endpoints](/images/projects/canvas-lite/swagger-submissions.png)

![Swagger UI showing grade updates and student and instructor grade views](/images/projects/canvas-lite/swagger-grades.png)

## API reference

- **Authentication.** `POST /auth/register`, `POST /auth/login`, and `POST /auth/me`.
- **Courses and enrollment.** `GET /courses` lists associated courses, `POST /courses` creates one, and `GET /courses/available` lists courses available to join. Students enroll with `POST /enrollments/` and drop with `DELETE /enrollments/{course_id}`.
- **Assignments.** `GET` and `POST /courses/{course_id}/assignments` list and create assignments. `GET /assignments/{assignment_id}` returns assignment details, and `DELETE /courses/{course_id}/assignments/{assignment_id}` removes an assignment.
- **Submissions.** `POST /assignments/{assignment_id}/submissions` uploads work. Under that same path, `GET /me` and `GET /me/latest` expose a student's history and latest attempt. Instructors have corresponding `/{student_id}` and `/{student_id}/latest` views.
- **Grades.** `PUT /submissions/{submission_id}/grades` saves a grade, and `GET /submissions/{submission_id}/grades/me` returns the student's own grade. `GET /assignments/{assignment_id}/grades` lists existing grades, and appending `/{student_id}` looks up one student's latest grade.

## Local development

Docker Compose runs FastAPI and PostgreSQL in separate containers. Swagger UI is available on the host at `http://localhost:8000/docs`, and PostgreSQL stores its data in a named volume.

![Local development topology showing the host browser, API container, database container, and database volume](/images/projects/canvas-lite/diagrams/local-deployment.png)

From the backend repository root, start the containers, apply migrations, and load the initial demo data.

```bash
docker compose up -d --build
docker compose exec api alembic upgrade head
docker compose exec api python app/db/seed.py
```

`GET /health` checks whether the API responds, and `GET /db-ping` checks the database connection.

## API validation

I used Swagger UI and seeded development data to exercise the API. The example below shows a successful `GET /courses` request returning the courses associated with the signed-in user.

![Swagger UI showing a 200 response from GET /courses with two example courses](/images/projects/canvas-lite/List_Courses_CLB.png)

### Manual validation scenarios

- **Authorization.** Send a protected request without a token, try to create a course as a student, and try to read another student's grade. Expect each request to be rejected.
- **Enrollment and deadlines.** Enroll twice in the same course and submit past the deadline for an assignment that disallows late work. Expect the duplicate enrollment and late upload to be rejected.
- **Submission history.** Upload twice and confirm both attempts remain in the history. Try grading the first attempt, then grade the latest attempt twice. Expect the stale attempt to be rejected and the second grading request to update the existing grade.

## Design trade-offs

- **Enrollment integrity.** Checking for an existing enrollment gives students a clear error. The unique database constraint also protects against duplicate rows when two requests arrive together.
- **Submission history.** Separate attempts preserve earlier work and keep feedback attached to a specific upload. When grading, the API orders attempts by submission time and uses the submission ID to break ties.
- **Local file storage.** A bind mount makes uploads easy to inspect during development. A multi-instance deployment would need shared storage so every API instance can access the same files.

## Future work

- Complete the course ownership checks on instructor grading routes and cover role and resource access with PostgreSQL integration tests.
- Test concurrent uploads and grade writes, then define conflict handling for requests that touch the same submission history.
- Expand the grade listing into a roster-based gradebook that includes unsubmitted and ungraded work.
- Add upload size and type limits, authenticated downloads, and shared storage for multi-instance deployments.

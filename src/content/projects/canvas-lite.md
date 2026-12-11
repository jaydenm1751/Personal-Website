## Overview

Canvas-Lite is a backend-focused learning management system (LMS) inspired by Canvas, designed to explore the architecture and engineering principles behind modern educational platforms. The project focuses on building a structured, secure, and extensible backend for managing users, courses, enrollments, and role-based permissions.

Built with FastAPI, PostgreSQL, and SQLAlchemy, Canvas-Lite implements a RESTful API with JWT-based authentication and role-based access control for students, instructors, and teaching assistants. The system utilizes a normalized relational database schema, managed through Alembic migrations, to maintain data integrity and enforce relationships between its core entities.

The primary objective of this project was to gain practical experience in backend system design, API development, relational database modeling, authentication, and authorization. Rather than recreating Canvas in its entirety, Canvas-Lite focuses on establishing the foundational infrastructure necessary to support a functional learning management platform.

The application is containerized using Docker Compose to provide a consistent development environment, with API functionality validated through interactive OpenAPI documentation and seeded end-to-end scenarios.

![Canvas-Lite List Courses API](../../../public/images/projects/canvas-lite/List_Courses_CLB.png)
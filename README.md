# Resume Backend

Node.js + Express + MongoDB backend for Resume Building & Career Ecosystem.

## Features
- JWT Authentication
- Resume Management
- Integration from external platforms


## Quick start
## Installation

1. `cp .env.example .env`
2. `npm install`
3. `npm run seed`
4. `npm run dev`
 
## Approach
-The focus was on scalability and integration readiness — enabling data from multiple external sources (like hackathons, courses, and projects) to automatically update a user’s resume.
-Each module (auth, resume, integrations) is independent yet connected, ensuring the system can easily evolve into a full career ecosystem.

## Tools & Technologies Used
-Node.js + Express.js → RESTful API development

-MongoDB + Mongoose → Schema-based data modeling

-JWT + bcrypt → Secure authentication and role-based access control

-dotenv, cors, morgan → Environment config, security, and logging

-Postman → API testing and documentation

## Improve
1.Implement an AI-based resume summary generator that auto-creates professional overviews based on achievements and skills.

2.Add webhook signature verification and rate-limiting to secure integrations.

3.Build a PDF resume generator endpoint using templates.

4.Add unit and integration tests using Jest & Supertest.

5.Develop a frontend dashboard for users and admins to visualize and manage resumes dynamically.

6.Authentication: current JWT short tokens; for production consider refresh tokens usage.

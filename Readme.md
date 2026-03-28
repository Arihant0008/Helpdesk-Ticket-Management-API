# Helpdesk Ticket Management API

A robust RESTful backend microservice built with Node.js, Express, and MongoDB. This system manages customer support requests, tracks ticket lifecycles, and securely isolates data using strict Role-Based Access Control (RBAC).

## 🚀 System Architecture
- **Backend Framework:** Node.js + Express.js
- **Database:** MongoDB (Mongoose) with embedded document schemas
- **Authentication:** JWT (JSON Web Tokens) secured via HTTP-Only Cookies
- **Containerization:** Docker & Docker Compose (Ready for AWS/GCP deployment)
- **Design Pattern:** Modular Monolith (Controller-Route-Model)

## 🔐 Security & Role-Based Access Control (RBAC)
The API features a custom, two-layer middleware pipeline to protect endpoints:
- **Layer 1 (Protect):** Validates HTTP-Only JWT cookies and prevents Cross-Site Scripting (XSS).
- **Layer 2 (Authorize):** Restricts access based on user hierarchy:
  - `Customer`: Can create tickets and view ONLY their own tickets.
  - `Agent`: Can view all tickets, add comments, and update status (Open -> In-Progress -> Resolved).
  - `Admin`: Full system access, including assigning tickets to specific agents.


# Enterprise Helpdesk Ticket Management API

[![Docker Hub](https://img.shields.io/badge/Docker%20Hub-arihant0008%2Fhelpdesk--api-blue?logo=docker)](https://hub.docker.com/repository/docker/arihant0008/helpdesk-api)

A robust RESTful backend microservice built with Node.js, Express, and MongoDB...

## 🐳 Quick Start (Run via Docker Hub)
You do not need to clone this repository or install Node.js to run this application. You can pull the pre-compiled image directly from Docker Hub.

1. Ensure Docker is running on your machine.
2. Run this single command to pull the image and start the API on port 3000:
   ```bash
   docker run -d -p 3000:3000 --name helpdesk-api -e MONGO_URI="<YOUR_MONGO_URL>" arihant0008/helpdesk-api:v1.0
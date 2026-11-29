# Backend Code Test

## Project Overview
This is a NestJS application that accepts `id1` and `id2` via a POST request. It checks if the combination exists in MySQL. If it does, it returns the associated `userID`. If not, it generates a new UUID v4, saves it to MySQL, and returns it. Redis is used as a cache to improve read performance for repeated requests.

## Technology Stack
- **Framework:** NestJS (Node.js + TypeScript)
- **Database:** MySQL 8 (via TypeORM)
- **Cache:** Redis
- **Documentation:** Swagger (OpenAPI)

## Prerequisites
- Docker and Docker Compose (Recommended for easiest setup)
- Node.js (v20+) - *Only required if running without Docker*

## Quick Start (Using Docker - Recommended)
The easiest way to run this project is using Docker, which automatically sets up the NestJS app, MySQL 8, and Redis.

1. Clone the repository.
2. Start the containers:
   ```bash
   docker-compose up --build
3. Access the Swagger API documentation at: http://localhost:3000/api
   You can test the POST /records endpoint directly from the Swagger UI.
   Alternatively, test the API via curl: 
   curl -X POST http://localhost:3000/records \
  -H "Content-Type: application/json" \
  -d '{"id1": "ABC123", "id2": "XYZ456"}'
# Doctor Consultation Backend API

A RESTful backend API built using Node.js, Express.js, Prisma ORM and MySQL.

## Features

- User Registration
- JWT Authentication
- Patient & Doctor Roles
- Doctor Profile
- Doctor Availability
- Book Appointment
- Accept/Reject Appointment
- Consultation
- Messaging

## Tech Stack

- Node.js
- Express.js
- Prisma ORM
- MySQL
- JWT
- bcrypt

## Installation

```bash
git clone https://github.com/shalugupta-dev/doctor-consultation-backend.git

cd doctor-consultation-backend

npm install

npx prisma migrate dev

npm run dev
```

## API Endpoints

### Authentication

POST /auth/register

POST /auth/login

GET /auth/profile

### Doctors

POST /doctors

GET /doctors

GET /doctors/:id

### Availability

POST /availability

GET /availability/:doctorId

### Consultation

POST /consultations

GET /consultations

GET /consultations/:id

### Appointment

POST /appointments

PATCH /appointments/:id/status

GET /appointments

GET /appointments/doctor/:doctorId

GET /appointments/patient/:patientId

### Messages

POST /messages


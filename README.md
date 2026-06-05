# Workspace Reservation System SPA

## Description

This project is a simple Single Page Application (SPA) for managing workspace reservations. It uses JavaScript, Vite, TailwindCSS, and JSON Server to provide authentication, role-based views, and reservation management.

## Technologies Used

- JavaScript ES6+
- Vite
- TailwindCSS
- JSON Server
- HTML5
- CSS3

## Installation

1. Clone the repository.
2. Run `npm install`.

## Running the project

Start the development server with:

```bash
npm run dev
```

## Running json-server

Start the mock API with:

```bash
npm run server
```


## Test Users

Admin:

```txt
admin@test.com
123456
```

Standard user:

```txt
user@test.com
123456
```

Second standard user:

```txt
user2@test.com
123456
```

## Project Structure

```txt
src/
├── api/
│   └── http.js
├── components/
│   ├── ReservationCard.js
│   └── Sidebar.js
├── controllers/
│   ├── home.controller.js
│   └── login.controller.js
├── router/
│   └── router.js
├── services/
│   └── reservation.service.js
├── views/
│   ├── homeView.js
│   ├── loginView.js
│   └── notFound.js
├── utils.js
├── main.js
└── style.css
```

## Role Permissions

- **Admin**
  - View all reservations
  - Create, edit, delete reservations
  - Approve or reject reservations

- **User**
  - View only own reservations
  - Create new reservations
  - Edit pending reservations
  - Cancel own reservations

## Technical Decisions

- Used modular structure for controllers, views, components, and services.
- Implemented routing with the History API in `src/router/router.js`.
- Stored session data in `localStorage` for persistence across refresh.
- Centralized API calls in `src/api/http.js`.
- Rendered views with template strings and DOM manipulation.


## Creator of the Project

Luis Guerrero
# Full Stack MERN App (Portfolio Assignment)

A Full Stack MERN App for CS 290. The application uses React for the user interface and a Node.js, Express, and MongoDB REST API for persistent exercise data.

## Features

- View all exercises in a table
- Create a new exercise
- Edit an existing exercise
- Delete an exercise
- Store exercises in MongoDB
- Validate exercise names, reps, weight, unit, and date

## Technology Stack

- React 18
- React Router
- Vite
- Express
- Mongoose
- MongoDB
- react-icons

## Exercise Fields

| Field | Rules |
| --- | --- |
| `name` | Non-empty string |
| `reps` | Positive integer |
| `weight` | Positive integer |
| `unit` | `lbs` or `kgs` |
| `date` | String in `MM-DD-YY` format |

## Getting Started

### Prerequisites

- Node.js and npm
- A MongoDB Atlas cluster or a local MongoDB installation

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd hujiaz_react
   ```

2. Install the frontend dependencies and the backend packages:

   ```bash
   npm install
   npm install express express-async-handler mongoose dotenv
   ```

3. Create a `.env` file in the project root:

   ```env
   MONGODB_CONNECT_STRING=<your-mongodb-connection-string>
   PORT=3000
   ```

   Do not commit `.env` or expose its MongoDB connection string.

### Run the Application

Start the Express API in one terminal:

```bash
node exercises_controller.mjs
```

Start the Vite development server in a second terminal:

```bash
npm run dev
```

Open the URL shown by Vite, usually `http://localhost:5173`.

## REST API

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/exercises` | Create an exercise |
| `GET` | `/exercises` | Retrieve all exercises |
| `GET` | `/exercises/:id` | Retrieve an exercise by ID |
| `PUT` | `/exercises/:id` | Update an exercise by ID |
| `DELETE` | `/exercises/:id` | Delete an exercise by ID |

### Example Request

```json
{
  "name": "Biceps Curl",
  "reps": 12,
  "weight": 20,
  "unit": "lbs",
  "date": "11-29-26"
}
```

## Project Structure

```text
src/
  components/
    ExerciseRow.jsx
    ExerciseTable.jsx
    Navigation.jsx
  pages/
    CreateExercise.jsx
    EditExercise.jsx
    HomePage.jsx
exercises_controller.mjs
exercises_model.mjs
vite.config.js
```

Vite proxies `/exercises` requests to the Express server at `http://localhost:3000`.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the frontend development server |
| `npm run build` | Create a production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |
| `node exercises_controller.mjs` | Start the Express/MongoDB API |

## Author

Jiazhang Hu

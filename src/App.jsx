import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage'
import CreateExercise from './pages/CreateExercise'
import EditExercise from './pages/EditExercise'
import Navigation from './components/Navigation';

function App() {
  
  const [exerciseToEdit, setExerciseToEdit] = useState();

  return (
    <div className="app">
      <header>
        <h1>Exercise Tracker</h1>
        <p>Full Stack MERN App Demonstration</p>
      </header>
      <Router>
        <Navigation/>
        <Routes>
          <Route path="/" element={<HomePage setExerciseToEdit={setExerciseToEdit} />}></Route>
          <Route path="/create-exercise" element={<CreateExercise />}></Route>
          <Route path="/edit-exercise" element={<EditExercise exerciseToEdit={exerciseToEdit} />}></Route>
        </Routes>
      </Router>
      <footer>
        <p>&copy; 2026 Jiazhang Hu</p>
      </footer>
    </div>
  )
}

export default App;

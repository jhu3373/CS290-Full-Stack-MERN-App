import { Link } from 'react-router-dom'
import ExerciseTable from '../components/ExerciseTable'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function HomePage({setExerciseToEdit}) {
    const [exercises, setExercises] = useState([]);
    const navigate = useNavigate();

    const loadExercise = async () => {
        const response = await fetch('/exercises');
        const data = await response.json();
        setExercises(data);
    }

    useEffect(() => {
        loadExercise();
    },[]);

    const onDelete = async (_id) => {
        const response = await fetch(
            `/exercises/${_id}`,
            { method: 'DELETE' });

        if (response.status === 204) {
            // update the table of exercises
            const getResponse = await fetch('/exercises');
            const exercises = await getResponse.json();
            setExercises(exercises);
        } else {
            alert(`Failed to delete exercise with _id ${_id}, status code = ${response.status}`);
        }
    };

    const onEdit = async (exercise) => {
        setExerciseToEdit(exercise);
        navigate(`/edit-exercise/`);
    };

    return (
        <>
            <h2>List of Exercises</h2>
            <ExerciseTable exercises={exercises} onDelete={onDelete} onEdit={onEdit}></ExerciseTable>
        </>
    )
}

export default HomePage;
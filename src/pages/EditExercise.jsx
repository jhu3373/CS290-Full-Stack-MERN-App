import { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function EditExercise({exerciseToEdit}) {

    const [name, setName] = useState(exerciseToEdit.name);
    const [reps, setReps] = useState(exerciseToEdit.reps);
    const [weight, setWeight] = useState(exerciseToEdit.weight);
    const [unit, setUnit] = useState(exerciseToEdit.unit);
    const [date, setDate] = useState(exerciseToEdit.date);

    const navigate = useNavigate();

    const editExercise = async () => {
        const editedExercise = {name, reps, weight, unit, date};
        const response = await fetch(
            `/exercises/${exerciseToEdit._id}`, {
                method: 'PUT',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(editedExercise)
            }
        );

        if (response.status === 200) {
            alert("Successfully updated the exercise!");
        } else {
            alert("Failed to update exercise, please check your input.");
        }
        // back to Home page
        navigate('/');
    };

    return(
        <div>
            <h2>Edit Exercise</h2>
            <table className="app-data-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Reps</th>
                        <th>Weight</th>
                        <th>Unit</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            <input 
                                type="text" 
                                value={name} 
                                onChange={(e) => setName(e.target.value)} />
                            </td>
                        <td>
                            <input 
                                type="number" 
                                value={reps} 
                                onChange={(e) => setReps(e.target.valueAsNumber)} />
                        </td>
                        <td>
                            <input 
                                type="number" 
                                value={weight} 
                                onChange={(e) => setWeight(e.target.valueAsNumber)} />
                        </td>
                        <td>
                            <select 
                                value={unit} 
                                onChange={(e) => setUnit(e.target.value)} >
                                <option value="lbs">lbs</option>
                                <option value="kgs">kgs</option>
                            </select>
                        </td>
                        <td>
                            <input 
                                type="text" 
                                value={date} 
                                onChange={(e) => setDate(e.target.value)} />
                        </td>
                        <td>
                            <button onClick={editExercise}>Edit</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

export default EditExercise;
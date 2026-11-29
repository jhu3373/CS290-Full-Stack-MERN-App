import {useState} from 'react'
import { useNavigate } from 'react-router-dom';

function CreateExercise() {

    const [name, setName] = useState('');
    const [reps, setReps] = useState('');
    const [weight, setWeight] = useState('');
    const [unit, setUnit] = useState('lbs');
    const [date, setDate] = useState('');

    const navigate = useNavigate();

    const newExercise = async () => {
        const newExercise = {name, reps, weight, unit, date};
        const response = await fetch(
            '/exercises', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(newExercise)
            }
        );

        if (response.status === 201) {
            alert("Successfully added the exercise!");
        } else {
            alert("Failed to add exercise, please check your input.");
        }
        // back to Home page
        navigate('/');
    };

    return(
        <div>
            <h2>Create Exercise</h2>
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
                        <button onClick={newExercise}>Add</button>
                    </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

export default CreateExercise;
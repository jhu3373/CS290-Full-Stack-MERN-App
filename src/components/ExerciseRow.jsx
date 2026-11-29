import '../App.css';
import { RiDeleteBin2Line, RiEdit2Line } from "react-icons/ri";

function ExerciseRow({ exercise, onDelete, onEdit }) {

    return (
        <tr>
            <td>{exercise.name}</td>
            <td>{exercise.reps}</td>
            <td>{exercise.weight}</td>
            <td>{exercise.unit}</td>
            <td>{exercise.date}</td>
            <td>
                <RiEdit2Line onClick={() => onEdit(exercise)} />
            </td>
            <td>
                <RiDeleteBin2Line onClick={() => onDelete(exercise._id)} />
            </td>
        </tr>
    )
}

export default ExerciseRow;
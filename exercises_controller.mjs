/**
 * Jiazhang Hu
 */
import 'dotenv/config';
import express from 'express';
import asyncHandler from 'express-async-handler';
import * as exercises from './exercises_model.mjs';

const PORT = process.env.PORT;
const app = express();

app.use(express.json());

app.listen(PORT, async () => {
    await exercises.connect()
    console.log(`Server listening on port ${PORT}...`);
});


function checkValidation(input) {
    // If any of the 5 properties is missing, the request is invalid.
    // If the request contains any property other than these 5 properties, again the request is invalid.
    if (Object.keys(input).length !== 5 ||
        !input.hasOwnProperty('name') ||
        !input.hasOwnProperty('reps') ||
        !input.hasOwnProperty('weight') ||
        !input.hasOwnProperty('unit') ||
        !input.hasOwnProperty('date')
    ) {
        return false;
    }

    // invalid request if the name is empty or null
    if ( input.name == "" || input.name == null || typeof input.name !== 'string') {
        return false;
    }
    // invalid request if the reps is null or smaller than 0 or not a integer
    if ( input.reps == null || input.reps <= 0 ||  !Number.isInteger(input.reps)) {
        return false;
    }
    // invalid request if the weight is null or smaller than 0
    if ( input.weight == null || input.weight <= 0 || !Number.isInteger(input.weight)) {
        return false;
    }
    // invalid request if the unit is not "kgs" or "lbs"
    if ( (input.unit != "kgs" && input.unit != "lbs") || typeof input.unit !== 'string' ) {
        return false;
    }
    // invalid request if the date is null or not in the format of MM-DD-YY
    if ( input.date == null || typeof input.date !== 'string' || !isDateValid(input.date) ) {
        return false;
    }
    
    return true;
}

/**
*
* @param {string} date
* Return true if the date format is MM-DD-YY where MM, DD and YY are 2 digit integers
*/
function isDateValid(date) {
    const format = /^\d\d-\d\d-\d\d$/;
    return format.test(date);
}


// create a new exercise with the query parameters provided in the body
app.post('/exercises', asyncHandler(async (req, res) => {

    // return 400 if the request body is invalid
    if (!checkValidation(req.body)){
        res.status(400).json({Error: "Invalid request"});
        return;
    }

    // return the json object for the new document created
    const exercise = await exercises.createExercise(
        req.body.name,
        req.body.reps,
        req.body.weight,
        req.body.unit,
        req.body.date
    );
    res.status(201).json(exercise);
}))

// read all the exercises
app.get('/exercises', asyncHandler(async (req, res) => {
    const allExercises = await exercises.getExercise();

    // the response will always be 200 with all existing exercises or an empty array
    res.status(200).json(allExercises);
}));

// read the exercise with the given id
app.get('/exercises/:id', asyncHandler(async (req, res) => {
    // try to find exercise with getExerciseById method
    const matchedExercise = await exercises.getExerciseById(req.params.id);

    // if no exercise is found with given id, response with 404
    if (matchedExercise == null) {
        res.status(404).json({Error: "Not found"});
    } else {
        // if found, return exercise information with 200
        res.status(200).json(matchedExercise);
    }
}))

// update the exercise with the given id and updated data
app.put('/exercises/:id', asyncHandler(async (req, res) => {
    // return 400 if the request body is invalid
    if (!checkValidation(req.body)){
        res.status(400).json({Error: "Invalid request"});
        return;
    }

    // try to update exercise with updateExercise method
    const updatedExercise = await exercises.updateExercise(req.params.id, req.body);

    // if no exercise is updated, response with 404
    if (updatedExercise == null) {
        res.status(404).json({Error: "Not found"});
    } else {
    // return updated exercise with 200
        res.status(200).json(updatedExercise);
    }
}));

// delete the exercise with the given id
app.delete('/exercises/:id', asyncHandler(async (req, res) => {
    // try to delete exercise with deleteExercise method
    const deletedExercise = await exercises.deleteExercise(req.params.id);

    // if no exercise is deleted, response with 404
    if (deletedExercise == null) {
        res.status(404).json({Error: "Not found"});
    } else {
    // return 204
        res.status(204).send();
    }
}));
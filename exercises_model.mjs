/**
 * Jiazhang Hu
 */
import mongoose from 'mongoose';
import 'dotenv/config';

const EXERCISE_DB_NAME = 'exercise_db';

let connection = undefined;

/**
 * This function connects to the MongoDB server and to the database
 *  'exercise_db' in that server.
 */
async function connect(){
    try{
        connection = await mongoose.connect(process.env.MONGODB_CONNECT_STRING, 
                {dbName: EXERCISE_DB_NAME});
        console.log("Successfully connected to MongoDB using Mongoose!");
    } catch(err){
        console.log(err);
        throw Error(`Could not connect to MongoDB ${err.message}`)
    }
}

export { connect};

const exerciseSchema = mongoose.Schema({
    name: { type: String, required: true },
    reps: { type: Number, required: true },
    weight: { type: Number, required: true },
    unit: { type: String, required: true },
    date: { type: String, required: true }
});

const Exercise = mongoose.model('Exercise', exerciseSchema);

// create a new exercise document and save it to the database
const createExercise = async (name, reps, weight, unit, date) => {
    const exercise = new Exercise({ name, reps, weight, unit, date });
    return exercise.save();
};

// return all the exercises
const getExercise = async () => {
    const query = Exercise.find();
    return query.exec();
};

// return the exercise with the given id
const getExerciseById = async (_id) => {
    const query = Exercise.findById(_id);
    return query.exec();
};

// update an existing exercise with the given id and updated data
const updateExercise = async (_id, updatedData) => {
    const filter = { _id: _id };

    // update the exercise document
    const result = await Exercise.updateOne(filter, updatedData);

    // reutrn null if no document was updated
    if (result.matchedCount === 0) {
        return null;
    }

    // return the updated exercise document
    const updatedExercise = await Exercise.findById(_id);
    return updatedExercise;
};

// delete the exercise with the given id
const deleteExercise = async (_id) => {
    const result = await Exercise.deleteOne({ _id: _id });

    // return null if no document was deleted
    if (result.deletedCount === 0) {
        return null;
    }

    return result;
}

export { createExercise, getExercise, getExerciseById, updateExercise, deleteExercise };
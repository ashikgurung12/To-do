import Routine from "../models/routineModel.js";
//getAllRoutines
export const getAllRoutines = async (req, res) => {
  try {
    const routines = await Routine.find();
    res
      .status(200)
      .json({ msg: "all routines fetched successfully", routines });
  } catch (error) {
    res.status(400).json({ msg: "failed to fetched all routines" });
  }
};

export const getRoutineById = async (req, res) => {
  try {
    const routine = await Routine.findById({ _id: req.params.id });
    if (!routine) {
      return res.status(404).json({ msg: "routine not found" });
    }
    res.status(200).json({ msg: "routine found successfully", routine });
  } catch (error) {
    res.status(400).json({ msg: "failed to fetched routine by id " });
  }
};

//postRoutines
export const postRoutines = async (req, res) => {
  try {
    const routine = await Routine.create(req.body);
    res.status(200).json({ msg: "routine created successfully", routine });
  } catch (error) {
    res.status(400).json({ msg: "error creating routine", error });
  }
};
//deleteRoutines
export const deleteRoutines = async (req, res) => {
  try {
    const routine = await Routine.findByIdAndDelete({ _id: req.params.id });
    if (!routine) {
      return res.status(404).json({ msg: "routine cannot be deleted" });
    }
    res.status(200).json({ msg: "routine deleted successfully" });
  } catch (error) {
    res.status(400).json({ msg: "error deleting routine" });
  }
};
//updateRoutines
export const updateRoutines = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;
    const updatedRoutine = await Routine.findByIdAndUpdate(
      id,
      { title, description },
      { new: true, runValidators: true }
    );
    if (!updatedRoutine) {
      return res.status(404).json({ msg: "routine not found" });
    }
    res
      .status(200)
      .json({ msg: "routine updated successfully", updatedRoutine });
  } catch (error) {
    res.status(400).json({ msg: "server error", error });
  }
};

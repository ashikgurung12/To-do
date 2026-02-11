import express from "express"
import { deleteRoutines,getAllRoutines,getRoutineById,postRoutines, updateRoutines } from "../controllers/routine.controller.js"

const router=express.Router()

router.get("/",getAllRoutines)
router.post("/",postRoutines)
router.delete("/:id",deleteRoutines)
router.put("/:id",updateRoutines)
router.get("/:id",getRoutineById)

export default router 

//
//routinebyid and postroutine, deleteroutinebyid,updateroutinebyid

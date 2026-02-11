// import React,{useState,useEffect} from "react";
// import Hero from "./Hero";


// import { apiRequest } from "../services/api";


// const Home = () => {
//   const [routines, setRoutines] = useState([]);

//   useEffect(() => {
//     const fetchRoutines = async () => {
//       try {
//         const res = await apiRequest.get("/routine");
//         setRoutines(res.data.routines);
//       } catch (err) {
//         console.log("Error fetching routines:", err);
//       }
//     };

//     fetchRoutines();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-100">
//       <Hero />

//       {/* Display Routines */}
//       <div className="max-w-4xl mx-auto mt-10 p-4">
//         <h2 className="text-3xl font-bold mb-6 text-center">All Routines</h2>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {routines.map((routine) => (
//             <div
//               key={routine._id}
//               className="bg-white shadow-lg rounded-xl p-5 border border-gray-200"
//             >
//               <h3 className="text-xl font-semibold mb-2">{routine.title}</h3>
//               <p className="text-gray-700 whitespace-pre-line">
//                 {routine.description}
//               </p>

//               <p className="text-sm text-gray-400 mt-4">
//                 Created: {new Date(routine.createdAt).toLocaleDateString()}
//               </p>
//             </div>
//           ))}
//         </div>

//         {routines.length === 0 && (
//           <p className="text-center text-gray-500 mt-6">No routines found.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Home;




import React, { useState, useEffect } from "react";
import Hero from "./Hero";
import { apiRequest } from "../services/api";
import { motion } from "framer-motion";
import { FaRegClock } from "react-icons/fa";
import { MdOutlinePlaylistAddCheck } from "react-icons/md";

const Home = () => {
  const [routines, setRoutines] = useState([]);

  useEffect(() => {
    const fetchRoutines = async () => {
      try {
        const res = await apiRequest.get("/routine");
        setRoutines(res.data.routines);
      } catch (err) {
        console.log("Error fetching routines:", err);
      }
    };

    fetchRoutines();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-rose-50">
      <Hero />

      <div className="max-w-5xl mx-auto mt-14 p-6">
        <h2 className="text-4xl font-bold mb-10 text-center font-serif text-rose-900 tracking-wide">
          Daily Routines
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {routines.map((routine) => (
            <motion.div
              key={routine._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.03 }}
              className="bg-white/80 backdrop-blur-md shadow-xl rounded-2xl border border-amber-200 p-6 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 opacity-10 text-8xl text-rose-300">
                <MdOutlinePlaylistAddCheck />
              </div>

              <h3 className="text-2xl font-semibold mb-3 text-rose-800 font-serif flex items-center gap-2">
                <MdOutlinePlaylistAddCheck className="text-rose-600" />
                {routine.title}
              </h3>

              <p className="text-gray-700 whitespace-pre-line leading-relaxed font-light tracking-wide">
                {routine.description}
              </p>

              <p className="text-sm text-gray-500 mt-5 flex items-center gap-2">
                <FaRegClock />
                Created: {new Date(routine.createdAt).toLocaleDateString()}
              </p>
            </motion.div>
          ))}
        </div>

        {routines.length === 0 && (
          <p className="text-center text-gray-500 mt-6">No routines found.</p>
        )}
      </div>
    </div>
  );
};

export default Home;

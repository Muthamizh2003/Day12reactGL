import { useState, useRef } from "react";
import useTimer from "../hooks/useTimer";

function WorkoutTracker() {

  const [sets, setSets] = useState(0);

  const inputRef = useRef();

  const seconds = useTimer();

  const addSet = () => {
    setSets(prev => prev + 1);
    inputRef.current.focus();
  };

  const resetWorkout = () => {
    setSets(0);
  };

  return (
    <div>
      <h2>Workout Tracker</h2>

      <p>Timer: {seconds} sec</p>

      <p>Sets Completed: {sets}</p>

      <input
        ref={inputRef}
        placeholder="Workout Name"
      />

      <br />
      <br />

      <button onClick={addSet}>
        Add Set
      </button>

      <button onClick={resetWorkout}>
        Reset
      </button>

    </div>
  );
}

export default WorkoutTracker;
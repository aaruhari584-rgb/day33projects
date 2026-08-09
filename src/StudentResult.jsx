import React, { useState } from "react";

function StudentResult() {

  const [mark, setMark] = useState("");

  return (
    <div>

      <h2>Student Result App</h2>

      <input
        type="number"
        placeholder="Enter Mark"
        value={mark}
        onChange={(e) => setMark(e.target.value)}
      />

      <br /><br />

      {mark === "" ? (
        <p>Please enter your mark</p>
      ) : mark >= 40 ? (
        <h3>Result: Pass</h3>
      ) : (
        <h3>Result: Fail</h3>
      )}

    </div>
  );
}

export default StudentResult;
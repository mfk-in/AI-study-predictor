import React, { useState } from "react";

function StudyForm({ predictor }) {

  const [sleep, setSleep] = useState(7);
  const [classes, setClasses] = useState(4);
  const [focus, setFocus] = useState(5);

  const [result, setResult] = useState(null);

  function handlePredict() {

    const prediction =
      predictor.predict(sleep, classes, focus);

    setResult(prediction);
  }

  return (
    <div>

      <h2>Study Time Predictor</h2>

      <label>Sleep Hours:</label>
      <input
        type="number"
        value={sleep}
        onChange={(e) => setSleep(Number(e.target.value))}
      />

      <br />

      <label>Class Hours:</label>
      <input
        type="number"
        value={classes}
        onChange={(e) => setClasses(Number(e.target.value))}
      />

      <br />

      <label>Focus Level (1-10):</label>
      <input
        type="number"
        value={focus}
        onChange={(e) => setFocus(Number(e.target.value))}
      />

      <br />

      <button onClick={handlePredict}>
        Predict Study Hours
      </button>

      {result && (
        <h3>
          Recommended Study Hours: {result}
        </h3>
      )}

    </div>
  );
}

export default StudyForm;
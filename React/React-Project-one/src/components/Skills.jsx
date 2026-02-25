import { useState } from "react";

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const handleSkills = (e) => {
    if (e.target.checked) {
      setSkills([...skills, e.target.value]);
    } else {
      setSkills([...skills.filter((items) => items != e.target.value)]);
    }
  };
  return (
    <div>
      <input onChange={handleSkills} type="checkbox" value="php" id="php" />
      <label htmlFor="php">PHP</label>
      <br />
      <input onChange={handleSkills} type="checkbox" value="java" id="java" />
      <label htmlFor="java">Java</label>
      <br />
      <input onChange={handleSkills} type="checkbox" value="react" id="react" />
      <label htmlFor="react">React</label>
      <br />
      <input onChange={handleSkills} type="checkbox" value="html" id="html" />
      <label htmlFor="html">Html</label>
      <h1>{skills.toString()}</h1>
    </div>
  );
}

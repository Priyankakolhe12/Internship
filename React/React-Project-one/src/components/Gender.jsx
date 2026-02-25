import { useState } from "react";

export default function Gender() {
  const [gender, setGender] = useState("female");
  return (
    <div>
      <input
        onChange={(event) => setGender(event.target.value)}
        value={"male"}
        type="radio"
        name="gender"
        id="male"
        checked={gender == "male"}
      />
      <label htmlFor="male">Male</label>
      <br />
      <input
        onChange={(event) => setGender(event.target.value)}
        value={"female"}
        type="radio"
        name="gender"
        id="female"
        checked={gender == "female"}
      />
      <label htmlFor="female">Female</label>
      <br />
    </div>
  );
}

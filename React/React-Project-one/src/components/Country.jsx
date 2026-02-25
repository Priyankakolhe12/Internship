import { useState } from "react";

export default function Country() {
  const [country, setCountry] = useState("india");
  return (
    <div>
      <select
        onChange={(e) => setCountry(e.target.value)}
        defaultValue={"india"}
      >
        <option value="india">India</option>
        <option value="usa">USA</option>
        <option value="pakistan">Pakistan</option>
      </select>
    </div>
  );
}

import { useState } from "react";

function Form1() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submit, setSubmit] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmit({ name, email });
    setName("");
    setEmail("");
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter Name"
        />
        <br />
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter Email"
        />
        <br />
        <button typr="submit">submit</button>
      </form>
      {submit && (
        <div>
          <h3>Submitted Data:</h3>
          <p>Name : {submit.name}</p>
          <p>Email : {submit.email}</p>
        </div>
      )}
    </div>
  );
}

export default Form1;

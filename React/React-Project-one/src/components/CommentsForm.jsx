import { useState } from "react";

export default function CommentsForm({ addNewComment }) {
  let [formData, setFormData] = useState({
    username: "",
    remarks: "",
    rating: 5,
  });

  let handleInputChange = (event) => {
    setFormData((currData) => {
      return { ...currData, [event.target.name]: event.target.value };
    });
  };

  let handleSubmit = (event) => {
    event.preventDefault();
    addNewComment(formData);
    setFormData({ username: "", remarks: "", rating: 5 });
  };

  return (
    <div>
      <h1>Give a Comment!</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username</label>
        <input
          placeholder="username"
          type="text"
          value={formData.username}
          name="username"
          onChange={handleInputChange}
        />
        <br />
        <br />
        <label htmlFor="remarks">Remarks</label>
        <textarea
          name="remarks"
          id="remarks"
          value={formData.remarks}
          placeholder="Add Remarks"
          onChange={handleInputChange}
        >
          Remarks
        </textarea>
        <br />
        <br />
        <label htmlFor="rating">Rating</label>
        <input
          type="number"
          placeholder="rating"
          id="rating"
          min={1}
          max={5}
          value={formData.rating}
          name="rating"
          onChange={handleInputChange}
        />
        <br />
        <br />
        <button>Add Comment</button>
      </form>
    </div>
  );
}

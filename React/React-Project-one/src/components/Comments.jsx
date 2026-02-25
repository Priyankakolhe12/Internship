import { useState } from "react";
import "./Comment.css";
import CommentsForm from "./CommentsForm";

export default function Comments() {
  let [comment, setComment] = useState([
    {
      username: "@pk",
      remarks: "great job!",
      rating: 5,
    },
  ]);

  let addNewComment = (comment) => {
    setComment((currComments) => [...currComments, comment]);
  };
  return (
    <div>
      <h3>All Comments</h3>
      {comment.map((comment, idx) => (
        <div className="comment" key={idx}>
          <p>{comment.username}</p>
          <span>{comment.remarks}</span>
          <br />
          <span>rating = {comment.rating}</span>
        </div>
      ))}
      <br />
      <hr />
      <br />
      <CommentsForm addNewComment={addNewComment} />
    </div>
  );
}

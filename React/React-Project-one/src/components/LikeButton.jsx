import { useState } from "react";

export default function LikeButton() {
  const [isLiked, setIsLiked] = useState(false);
  const [clicks, setClick] = useState(0);
  let toggleLike = () => {
    setIsLiked(!isLiked);
    setClick(clicks + 1);
  };
  let likeStyle = { color: "red" };
  return (
    <div>
      <h1>Like Button using state</h1>
      <p>Clicks = {clicks}</p>
      <p onClick={toggleLike}>
        {isLiked ? (
          <i className="fa-solid fa-heart" style={likeStyle}></i>
        ) : (
          <i className="fa-regular fa-heart"></i>
        )}
      </p>
    </div>
  );
}

import { useState } from "react";
//import "./Lottery.css";
import Ticket from "./Ticket";

export function genTicket(n) {
  let arr = new Array(n);
  for (let i = 0; i < n; i++) {
    arr[i] = Math.floor(Math.random() * 10);
  }
  return arr;
}

export function sum(arr) {
  return arr.reduce((sum, curr) => sum + curr, 0);
}

export default function Lottery({ n = 3, winCondition }) {
  let [ticket, setTicket] = useState(genTicket(n));
  let isWinning = winCondition(ticket);
  let buyTicket = () => {
    setTicket(genTicket(n));
  };
  return (
    <div>
      <h1>Lottery Game!</h1>
      <Ticket ticket={ticket} />
      <button onClick={buyTicket}>Buy new ticket</button>
      <br />
      <br />
      <h3>{isWinning && "Congratulations, you won!"}</h3>
    </div>
  );
}

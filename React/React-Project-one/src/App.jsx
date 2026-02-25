import Counter from "./components/Counter";
import AmazonCard from "./components/AmazonCard";
import Button from "./components/Botton";
import Form from "./components/Form";
import Form1 from "./components/form1";
import Form2 from "./components/Form2";
import LikeButton from "./components/LikeButton";
import Practice3 from "./components/Practice3";
import Practicemap1 from "./components/Practicemap1";
import Practicemap2 from "./components/Practicemap2";
import Skills from "./components/Skills";
import Country from "./components/Country";
import Gender from "./components/Gender";
import MyForm from "./components/MyForm";
import LudoBoard from "./components/LudoBoard";
import TodoList from "./components/TodoList";
import Lottery from "./components/Lottery";
import { sum } from "./components/Lottery";
import Comments from "./components/Comments";

function App() {
  // let winCondition = (ticket) => {
  //   return sum(ticket) === 15;
  // };
  return (
    <>
      <div>
        {/* Implemented Button  (onclick)*/}
        {/* <Button /> */}

        {/* implemented counter used usestate, onclick */}
        {/* <Counter />
        <LikeButton /> */}

        {/* Implemented props, array (Created cards of product) */}
        {/* <h1>Blockbuster Deals | Shop now</h1>
        <AmazonCard /> */}

        {/* Implemented object in LudoBoard game */}
        {/* <LudoBoard /> */}

        {/* Implemented Object, map, Array, filter (Displayed Information of Students in Table)*/}
        {/* <Practicemap1 /> */}

        {/* Implemented useState, filter, map, button, onclick (Showed the expensive and all products)*/}
        {/* <Practicemap2 /> */}

        {/* Implemented useEffect and useState (Data not displayed until time out)*/}
        {/* <Practice3 /> */}

        {/* Implemented a Todo List */}
        <TodoList />

        {/* Implement a Lottery Game */}
        {/* <Lottery n={3} winCondition={winCondition} /> */}

        {/* Implemented useState for name, email, submit  */}
        {/* <Form1 /> */}

        {/* Implemented useState for name, email, submit using Object*/}
        {/* <Form2 /> */}

        {/* Implement checkboxes */}
        {/* <Skills /> */}

        {/* Implemented Advanced Form - name, email , password, radio button, checkbox, dropdown, submit,  */}
        {/* <Form /> */}

        {/* Implemented Dropdown */}
        {/* <Country /> */}

        {/* Implemented Radio Button */}
        {/* <Gender /> */}

        {/* <MyForm /> */}

        {/* Implemented Comment form */}
        {/* <Comments /> */}
      </div>
    </>
  );
}

export default App;

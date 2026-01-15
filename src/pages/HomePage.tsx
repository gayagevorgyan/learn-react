import Button from "../components/Button";
import ToDoList from "../components/ToDoList";
import Counter from "../components/Counter";
import Card from "../components/Card";
import { cardData } from "../datas/cardData";
import "./HomePage.css";

const HomePage = () => {
  return (
    <div>
      <Button size="sm" variant="secondary" onClick={() => {}}>
        small button
      </Button>

      <Button onClick={() => {}}>medium button</Button>

      <Button size="lg" variant="danger" onClick={() => {}}>
        large button
      </Button>

      <ToDoList />
      <Counter />

      <div className="card-data-wrapper">
        {cardData.map((item) => (
          <Card
            key={item.src}
            src={item.src}
            title={item.title}
            price={item.price}
          >
            {item.bodyData}
          </Card>
        ))}
      </div>
    </div>
  );
};

export default HomePage;

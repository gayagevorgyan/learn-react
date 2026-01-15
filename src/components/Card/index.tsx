import "./Card.css";

type CardProps={
  title: string ; 
  children: React.ReactNode
  price: string;
  src: string;
}

const Card:React.FC<CardProps> = ({ title, children, price, src }) => {
  return (
    <div className="card-wrapper">
      <img src={src} />
      <h2>{title}</h2>
      <p>{children}</p>
      <p>{price}</p>
    </div>
  );
}

export default Card;

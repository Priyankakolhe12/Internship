import Price from "./price";
import "./Product.css";

function Product({ title, idx }) {
  let oldPrices = ["12,495", "11,999", "1,599", "600"];
  let newPrices = ["8,999", "9,999", "2,999", "899"];
  let description = [
    ["8,000 DPI", "5 Programmable buttons"],
    ["intuitive surface", "designed for ipad Pro"],
    ["designed for ipad Pro", "intuitive surface"],
    ["wireless", "optical orientation"],
  ];
  return (
    <div className="Product">
      <h4>{title}</h4>
      <p>{description[idx][0]}</p>
      <p>{description[idx][1]}</p>
      <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]} />
    </div>
  );
}
export default Product;

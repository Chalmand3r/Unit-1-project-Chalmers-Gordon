import "../css/subcategory.css";

function InsuranceCard({ insurance, onAdd }) {
  return (
    <div className="insurance-card">
      <h2 className="name">{insurance.name}</h2>
      <p><strong>Type: </strong> {insurance.type}</p>
      <p><strong>Description:</strong> {insurance.description}</p>
      <button onClick={() => onAdd(insurance)}>Add to Cart</button>
    </div>
  );
}

export default InsuranceCard;
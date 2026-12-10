function InsuranceCard({ insurance, onAdd }) {
  return (
    <div className="insurance-card">
      <h2>{insurance.name}</h2>
      <p>Type: {insurance.type}</p>
      <p> {insurance.description}</p>
      <button onClick={() => onAdd(insurance)}>Add to Cart</button>
    </div>
  );
}

export default InsuranceCard;
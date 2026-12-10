{
    Property.map((item) => (
        <div key={item.id}>
            <h2>{item.name}</h2>
            <p>{item.description}</p>
            <InsuranceCard insurance={item} onAdd={onAdd} />
        </div>
    ))
}
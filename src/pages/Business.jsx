import InsuranceCard from "../components/InsuranceCard.jsx";
import { Link } from "react-router-dom";
import "../css/subcategory.css";

const businessSubcategories = [ //an array of objects for all business subcagegories
    {
        id: "core",
        type: "Business",
        name: "Core Business Liability ",
        description: `Policies that protect a company when a customer, client, or member of the public sues for bodily injury, property damage, or financial loss caused by business operations: 
        Commercial General Liability (CGL): The foundational policy covering slip-and-fall customer injuries, accidental damage to a client’s property, and advertising injuries, like copyright infringement or slander. 
        Professional Liability / Errors & Omissions (E&O): Covers legal defense and settlements when a client claims your professional advice, service, or mistake caused them financial harm. 
        Product Liability Insurance: Protects manufacturers, wholesalers, distributors, and retailers if a product they make or sell is defective and injures a consumer or damages property. 
        Commercial Umbrella/Excess Liability: Adds extra liability limits typically $1 million to $10 million+ above a business’s general liability, commercial auto, and employers' liability policies.`
    },
    {
        id: "property",
        type: "Business",
        name: "Commercial Property & Operations",
        description: `Extra Policies that protect the physical buildings, equipment, inventory, and cash flow a business needs to stay open: 
        Commercial Property Insurance: Covers owned or leased buildings, office furniture, computers, tools, and inventory against fire, theft, vandalism, and severe weather. 
        Business Interruption (Business Income) Insurance: Replaces lost net income and pays ongoing fixed expenses (rent, payroll, loan payments) if a covered disaster forces the business to temporarily shut down. 
        Equipment Breakdown (Boiler & Machinery): Covers sudden mechanical or electrical failure of critical business equipment—such as commercial HVAC systems, refrigeration units, servers, and manufacturing machinery.
        Inland Marine Insurance: Despite the name, this covers business property on land that moves from place to place—including contractor tools, mobile medical equipment, and goods in transit.`
    },
    {
        id: "employee",
        type: "Business",
        name: "Employee & Management Protection",
        description: `Policies required by law or designed to protect employees, executives, and board members: 
        Workers’ Compensation Insurance: Pays medical bills, rehabilitation costs, and partial lost wages for employees injured or sickened on the job (mandatory in almost every state once a business hires employees). 
        Employers' Liability Insurance: Typically bundled with workers' comp; protects the business if an injured employee sues outside the workers' comp system claiming employer negligence. 
        Directors & Officers (D&O) Liability: Protects the personal assets of corporate directors, officers, and board members if they are sued by shareholders, investors, or regulators over management decisions. 
        Employment Practices Liability Insurance (EPLI): Covers lawsuits filed by employees alleging wrongful termination, discrimination, sexual harassment, or retaliation. 
        Fiduciary Liability & Key Person Insurance: Fiduciary liability protects managers of employee benefit/401(k) plans; Key Person life/disability insurance compensates the company if a founder or top executive dies or becomes disabled.`

    },
    {
        id: "cyber",
        type: "Business",
        name: "Cyber, Crime & Financial Risk",
        description: `Policies built to protect businesses against digital attacks, internal fraud, and non-payment by clients: 
        Cyber Liability & Data Breach Insurance: Covers first-party costs (ransomware extortion, data recovery, forensic IT, customer breach notifications) and third-party lawsuits following a cyberattack or privacy breach. 
        Commercial Crime & Fidelity Bonds: Protects against financial losses from employee theft, embezzlement, forgery, robbery, and social-engineering wire fraud. 
        Trade Credit / Accounts Receivable Insurance: Protects a business if major B2B customers go bankrupt or fail to pay their invoices. 
        Surety Bonds: Three-party contracts (common in construction and licensing) guaranteeing that a business will fulfill its contractual or legal obligations.`
    },
    {
        id: "commercial",
        type: "Business",
        name: "Commercial Auto, Marine & Aviation",
        description: `Policies covering vehicles, vessels, and aircraft used for business operations: 
        Commercial Auto & Trucking: Covers company-owned cars, service vans, box trucks, and long-haul semi-trucks, including Motor Truck Cargo coverage for freight being hauled. 
        Hired & Non-Owned Auto (HNOA): Protects a business when employees use their personal vehicles or rental cars for work tasks (such as making deliveries or visiting clients). 
        Ocean Marine & Aviation: Covers international cargo ships, commercial vessels, commercial aircraft, and commercial drone (UAS) operations.`
    },
    {
        id: "industry",
        type: "Business",
        name: "Packaged & Industry-Specific Policies",
        description: `Pre-bundled policies for small businesses and specialized coverage for high-risk industries: 
        Business Owner’s Policy (BOP): A cost-saving bundle for small-to-midsize businesses that combines Commercial General Liability, Commercial Property, and Business Interruption into a single policy. 
        Medical Malpractice Insurance: Specialized professional liability for doctors, nurses, dentists, clinics, and hospitals against claims of medical negligence. 
        Pollution / Environmental Liability: Covers cleanup costs and third-party injury claims resulting from hazardous waste, chemical spills, or mold (essential for contractors, manufacturers, and fuel companies). 
        Liquor Liability / Dram Shop Insurance: Protects bars, restaurants, breweries, and event venues if an intoxicated customer causes injuries or property damage after being served. 
        Political Risk & Trade Disruption: Protects multinational companies operating overseas against war, expropriation, or currency freezes.`
    },
];

function Business({ addToCart }) { // create business component and receive addToCart function as prop from parent component
  return (
    <main className="business-container">
      <h1 className="title">Business Insurance</h1>

      <section className="business-list">
        {businessSubcategories.map((subcategory) => ( //loop through businessSubcategories array and creates InsuranceCard component for each subcategory
          <InsuranceCard //child component of business
            key={subcategory.id} //cards get unique key
            insurance={subcategory} //passes subcategory object to insuranceCard through insurance prop
            onAdd={addToCart} //passes addToCart function to InsuranceCard through onAdd prop
          /> 
        ))}
      </section>
      <Link to="/cart" className="cart-btn"><button>View Cart</button></Link> //navigation to cart page
    </main>
  );
}

export default Business;
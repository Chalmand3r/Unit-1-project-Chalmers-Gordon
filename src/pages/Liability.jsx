import InsuranceCard from "../components/InsuranceCard.jsx";
import { Link } from "react-router-dom";
import "../css/subcategory.css";

const liabilitySubcategories = [ //an array of objects for all liability subcagegories
    {
        id: "catastrophic",
        type: "Liability",
        name: "Catastrophic Personal Liability",
        description: `Policies designed to protect your personal savings, home equity, and future wages from major lawsuits that exceed the limits of your standard home or auto policies: 
        Personal Umbrella Insurance: Adds an extra layer of liability coverage (typically $1 million to $5 million+) on top of your homeowners, renters, and auto policies, and also covers personal injury claims like libel, slander, and defamation. 
        Excess Liability Insurance: Similar to an umbrella policy, it increases dollar limits on underlying policies, though it typically does not broaden coverage to include new types of claims. 
        Personal Injury & Libel Endorsements: Standalone or add-on protection for non-physical reputational harm, such as false arrest, wrongful eviction, or online defamation.`
    },
    {
        id: "travel",
        type: "Liability",
        name: "Travel & Event Protection",
        description: `Short-term policies that protect nonrefundable deposits, trip disruptions, and one-time gatherings: 
        Comprehensive Travel Insurance: Reimburses prepaid, nonrefundable trip expenses (flights, hotels, cruises) for covered cancellations, trip delays, lost baggage, and emergency medical evacuation. 
        Cancel For Any Reason (CFAR) Upgrades: An optional travel add-on that reimburses a percentage (typically 50% to 75%) of trip costs even if you cancel for a reason not listed in a standard policy. 
        Special Event & Wedding Insurance: Covers cancellations, vendor no-shows, property damage to a venue, and host liquor liability for weddings, parties, and private gatherings. 
        Tuition Insurance: Reimburses nonrefundable college tuition, fees, and housing if a student must withdraw mid-semester due to a serious illness, injury, or mental health condition.`
    },
    {
        id: "pets",
        type: "Liability",
        name: "Pets, Devices & Everyday Valuables",
        description: `Targeted policies covering high-frequency personal expenses and portable items that carry high deductibles or exclusions under standard home policies: 
        Pet Insurance: Reimburses veterinary bills for accidents, illnesses, surgeries, and prescription medications (with optional wellness riders for routine checkups and vaccines). 
        Cell Phone & Electronics Insurance: Covers accidental screen cracks, liquid damage, mechanical failure, and theft for smartphones, laptops, and tablets. 
        Extended Warranties & Service Contracts: Covers mechanical and electrical breakdowns on appliances, electronics, and home systems after the manufacturer's warranty expires. 
        Musical Instrument & Camera Floaters: Standalone policies tailored to hobbyists or semi-pros whose gear isn't fully covered away from home.`

    },
    {
        id: "financial",
        type: "Liability",
        name: "Financial, Identity & Legal Protection",
        description: `Policies that protect your credit, bank accounts, mortgage obligations, and legal fees rather than physical objects: 
        Identity Theft & Personal Cyber Insurance: Covers fraud resolution expenses, lost wages, legal fees, credit monitoring, and losses from online extortion or cyberbullying.
        Private Mortgage Insurance (PMI) & Mortgage Protection: PMI protects the lender if you put less than 20% down on a home, while Mortgage Protection Insurance (MPI) pays off your mortgage if you die or become disabled. 
        Prepaid Legal / Legal Expense Insurance: Covers attorney consultations, document review, and representation for common personal legal matters like traffic tickets, wills, or landlord-tenant disputes. 
        Kidnap & Ransom (K&R) Insurance: Specialized coverage for executives, missionaries, or travelers working in high-risk regions, covering ransom demands, crisis negotiators, and medical evacuation.`
    },
    {
        id: "niche",
        type: "Liability",
        name: "Niche Hobby, Aviation & Marine Risks",
        description: `Specialized policies for personal assets and activities that standard auto, home, and umbrella policies explicitly exclude: 
        Private Aviation / Aircraft Insurance: Covers personal airplanes, gliders, and commercial or recreational drones (UAS) for hull damage and third-party liability. 
        Yacht & Ocean Marine Insurance: Goes beyond standard small-boat coverage to insure large vessels navigating open ocean waters, including crew liability and salvage costs. 
        Hole-in-One & Prize Indemnity Insurance: Covers the cost of high-value prizes (like a car or cash payout) offered at charity golf tournaments or promotional contests. 
        Livestock & Equine Insurance: Covers mortality, theft, and major medical/surgical expenses for horses and high-value animals.`
    },
];

function Liability({ addToCart }) { // create liability component and receive addToCart function as prop from parent component
  return (
    <main className="liability-container">
      <h1 className="title">Liability Insurance</h1>

      <section className="liability-list">
        {liabilitySubcategories.map((subcategory) => ( //loop through liabilitySubcategories array and creates InsuranceCard component for each subcategory
          <InsuranceCard //child component of Liability
            key={subcategory.id} //cards get unique key
            insurance={subcategory} //passes subcategory object to insuranceCard through insurance prop
            onAdd={addToCart} //passes addToCart function to InsuranceCard through onAdd prop
          />
        ))}
      </section>
      <Link to="/cart" className="cart-btn"><button>View Cart</button></Link>
    </main>
  );
}

export default Liability;
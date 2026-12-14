import InsuranceCard from "../components/InsuranceCard.jsx";
import { Link } from "react-router-dom";
import "../css/subcategory.css";

const vehicleSubcategories = [ 
  {
        id: "auto",
        type: "Vehicle",
        name: "Auto Insurance",
        description: `A standard personal auto policy isn't a single coverage—it is a bundle of six distinct coverage types that protect different risks: 
        Bodily Injury Liability: Pays for medical bills, lost wages, and legal defense if you injure or kill someone in an at-fault accident. 
        Property Damage Liability: Pays to repair or replace someone else’s vehicle, fence, mailbox, or property you damage. 
        Collision: Pays to repair or replace your car after a crash with another vehicle or object (like a tree or guardrail), regardless of fault. 
        Comprehensive (Other Than Collision): Covers non-crash damage to your car—including theft, vandalism, hail, flooding, fire, falling objects, and hitting an animal. 
        Uninsured / Underinsured Motorist (UM/UIM): Covers your medical bills (and sometimes car repairs) if you are hit by a driver with no insurance, too little insurance, or a hit-and-run driver. 
        Medical Payments (MedPay) & Personal Injury Protection (PIP): Pays medical expenses for you and your passengers regardless of fault; PIP also covers lost wages and essential services.`
    },
    {
        id: "optional-auto",
        type: "Vehicle",
        name: "Optional Auto Insurance",
        description: `Extra coverages added onto a standard policy to cover specific gaps and inconveniences: 
        Gap Insurance (Loan/Lease Payoff): Pays the difference between your car’s depreciated actual cash value and what you still owe on your auto loan or lease if the car is totaled. 
        Rental Reimbursement: Pays for a rental car while your vehicle is in the shop for a covered claim. 
        Roadside Assistance / Towing: Covers towing, flat-tire changes, jump-starts, lockout service, and emergency fuel delivery. 
        New Car Replacement & OEM Parts: Replaces a totaled newer car with a brand-new model (without depreciation) or guarantees repairs use original manufacturer parts. 
        Custom Parts & Equipment (CPE): Covers aftermarket upgrades like custom wheels, stereo systems, lift kits, or paint jobs.`
    },
    {
        id: "specialty",
        type: "Vehicle",
        name: "Specialty & Recreational Vehicle Insurance",
        description: `Policies tailored to vehicles with different risk profiles, seasonal usage, or storage needs than a daily commuter car: 
        Motorcycle & Scooter Insurance: Covers street bikes, cruisers, mopeds, and dirt bikes, often including helmet/riding gear coverage. 
        RV & Motorhome Insurance: Combines auto coverage with home-like protections for personal belongings, awnings, and vacation liability. 
        Boat & Watercraft Insurance: Covers powerboats, sailboats, and personal watercraft (like Jet Skis) for hull damage, on-water towing, and fuel spills. 
        Off-Road & Seasonal Vehicles: Dedicated policies for ATVs, UTVs/side-by-sides, golf carts, and snowmobiles. 
        Classic & Collector Car Insurance: Uses agreed value coverage (rather than depreciated value) for antique, vintage, or exotic cars driven infrequently.`

    },
    {
        id: "situational",
        type: "Vehicle",
        name: "Usage-Based & Situational Auto Insurance",
        description: `Policies categorized by how or how often a person drives rather than the vehicle itself: 
        Pay-Per-Mile / Telematics Insurance: Rates are calculated based on actual miles driven and real-time driving habits tracked via a mobile app or plug-in device. 
        Non-Owner Car Insurance: Provides liability coverage for people who don't own a car but frequently rent, borrow, or use car-sharing services. 
        High-Risk / SR-22 Insurance: Not a separate policy type, but a state-mandated certificate attached to a policy for drivers with major violations (like a DUI or driving uninsured) to prove minimum financial responsibility. 
        Rideshare & Delivery Endorsements: Bridges the coverage gap for drivers using personal cars for Uber, Lyft, DoorDash, or Instacart.`
    },
    {
        id: "commercial",
        type: "Vehicle",
        name: "Commercial and Fleet Vehicle Insurance",
        description: `Policies designed when vehicles are owned by a business or used primarily for commercial work: 
        Commercial Auto Insurance: Covers business-owned cars, vans, pickup trucks, and box trucks with higher liability limits. 
        Commercial Trucking / Motor Carrier: Specialized policies for semi-trucks, tractor-trailers, and long-haul freight, including motor truck cargo coverage. 
        Hired & Non-Owned Auto (HNOA): Protects a business when employees drive their own personal cars or rental cars for work errands. 
        Fleet Insurance: Insures multiple company vehicles under a single master policy for easier administration.`
    },
];

function Vehicle({ addToCart }) { // create Vehicle component and receive addToCart function as prop from parent component
  return (
    <main className="vehicle-container">
      <h1 className="title">Vehicle Insurance</h1>

      <section className="vehicle-list">
        {vehicleSubcategories.map((subcategory) => ( //loop through vehicleSubcategories array and creates InsuranceCard component for each subcategory
          <InsuranceCard //child component of Vehicle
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

export default Vehicle;
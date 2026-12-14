import InsuranceCard from "../components/InsuranceCard.jsx";
import { Link } from "react-router-dom";
import "../css/subcategory.css";

const propertySubcategories = [ //an array of objects for all property subcagegories
    {
        id: "occupant",
        type: "property",
        name: "Occupancy & Property Type",
        description: `The insurance industry classifies residential policies using standardized forms based on who lives in the property and what kind of building it is: 
        Homeowners Insurance (HO-1, HO-2, HO-3, HO-5): Covers single-family owner-occupied houses. HO-3 is the standard policy, while HO-5 offers the broadest open-peril protection for both your house and belongings. 
        Condo/Co-op Insurance: Covers interior walls, upgrades, personal belongings, and liability—working alongside the HOA’s master policy that covers the exterior building. 
        Renters Insurance (HO-4): Covers a tenant’s personal belongings, personal liability, and temporary hotel bills, since the landlord insures the physical building. 
        Landlord / Dwelling Fire Insurance (DP-1, DP-2, DP-3): Designed for rental properties you own but don’t live in, covering the building structure, landlord-owned appliances, and loss of rental income. 
        Mobile & Manufactured Home Insurance (HO-7): Tailored specifically for factory-built homes, covering both the structure on its foundation and risks during transit. 
        Vacant Home Insurance: Specialized short-term coverage for unoccupied properties, which standard homeowners policies typically exclude after 30 to 60 days.`
    },
    {
        id: "homeowners",
        type: "property",
        name: "Core Homeowners Coverage Parts",
        description: `A standard homeowners policy isn't one single coverage—it is broken into six standard buckets labeled Coverage A through F: 
        Coverage A – Dwelling: Pays to repair or rebuild the physical structure of your home (walls, roof, built-in appliances). 
        Coverage B – Other Structures: Covers detached structures on your property like fences, sheds, detached garages, and pools. 
        Coverage C – Personal Property: Covers your movable belongings—furniture, electronics, clothing, and tools—even when they are away from home. 
        Coverage D – Loss of Use (Additional Living Expenses): Pays for hotel bills, restaurant meals, and extra commuting costs if a covered disaster makes your home uninhabitable. 
        Coverage E – Personal Liability: Covers legal fees and damages if someone is injured on your property or you accidentally damage someone else’s property. 
        Coverage F – Medical Payments to Others: Pays small, immediate medical bills for guests hurt on your property regardless of fault, helping prevent lawsuits.`
    },
    {
        id: "catastrophic",
        type: "property",
        name: "Catastrophic & Excluded Peril Policies",
        description: `Standard home policies strictly exclude certain major natural disasters, requiring standalone policies or specialized state pools: 
        Flood Insurance: Covers rising water and storm surge (sold through the federal NFIP or private flood insurers), which standard home policies never cover. 
        Earthquake Insurance: Covers structural and personal property damage caused by ground shaking (often carrying a separate percentage deductible). 
        Windstorm / Hurricane Insurance: Standalone policies or separate wind deductibles required in high-risk coastal regions where wind damage is excluded from standard policies. 
        Mine Subsidence Insurance: Available in specific mining states to cover ground collapse over old underground mines.`

    },
    {
        id: "optional",
        type: "property",
        name: "High-Value & Mechanical Endorsements",
        description: `Optional riders attached to a standard policy to close specific coverage gaps or increase payout limits: 
        Scheduled Personal Property (Valuables Floater): Removes standard sub-limits to insure high-value items like engagement rings, fine art, watches, firearms, or collectibles for their full appraised value. 
        Water Backup & Sump Pump Overflow: Covers damage caused when sewers, drains, or sump pumps back up into a basement—one of the most common excluded claims. 
        Equipment Breakdown / Service Line Coverage: Covers sudden mechanical failure of major home systems (HVAC, water heaters) or underground utility pipes (water, sewer, power lines) running from the street to your house. 
        Ordinance or Law Coverage: Pays the extra cost to rebuild an older home up to modern building codes after a loss. 
        Extended / Guaranteed Replacement Cost: Adds an extra buffer (often 25% to 50% above your dwelling limit) if construction and material costs spike after a widespread disaster.`
    },
    {
        id: "rural",
        type: "property",
        name: "Rural, Land & Specialty Property Policies",
        description: `Policies built for properties that go beyond a standard suburban residential lot: 
        Farm & Ranch Insurance: A hybrid policy combining homeowners coverage with commercial agricultural protection for barns, tractors, livestock, crops, and farm liability. 
        Builders Risk (Course of Construction): Protects buildings while they are actively being built or undergoing major structural renovation. 
        Title Insurance: A one-time policy purchased at closing that protects homeowners and mortgage lenders against hidden ownership disputes, liens, or forged deeds from the past.`
    },
];

function Property({ addToCart }) { // create Property component and receive addToCart function as prop from parent component
  return (
    <main className="property-container">
      <h1 className="title">Property Insurance</h1>

      <section className="property-list">
        {propertySubcategories.map((subcategory) => ( //loop through propertySubcategories array and creates InsuranceCard component for each subcategory
          <InsuranceCard //child component of Property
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

export default Property;
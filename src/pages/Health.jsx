import InsuranceCard from "../components/InsuranceCard.jsx";
import { Link } from "react-router-dom";
import "../css/subcategory.css";

const healthSubcategories = [ //an array of objects for all health subcagegories
    {
        id: "comprehensive",
        type: "Health",
        name: "Comprehensive Care",
        description: `Coverage for a wide range of medical services, including preventive care, diagnostics, and treatments. This is core health insurance that covers everyday healthcare, hospitalizations, surgeries, prescriptions, and preventive care. 
        By Network Type: HMO, PPO, EPO, POS, and High-Deductible Health Plans. 
        By Metal Tier ACA: Catastrophic, Bronze, Silver, Gold, and Platinum.`
    },
    {
        id: "government",
        type: "Health",
        name: "Government & Public Programs",
        description: `Taxpayer-funded programs designed for specific demographics based on age, income, or service. 
        Medicare: Coverage for adults 65+ and certain younger people with disabilities (Parts A, B, C, and D). 
        Medicaid & CHIP: Income-based coverage for low-income individuals, families, and children. 
        Military & Veterans: TRICARE (active duty and retirees) and VA Health Care.`
    },
    {
        id: "ancillary",
        type: "Health",
        name: "Ancillary Care",
        description: `Standalone policies that cover routine, everyday healthcare typically excluded from standard adult major medical plans. 
        Dental Insurance: Preventive cleanings, fillings, crowns, and orthodontics. 
        Vision Insurance: Eye exams, glasses, and contact lenses. 
        Hearing Plans: Hearing exams and hearing aids.`
    },
    {
        id: "supplemental",
        type: "Health",
        name: "Supplemental & Indemnity Care",
        description: `Policies designed to fill financial gaps by paying direct cash benefits to you—rather than paying doctors—to help cover high deductibles or non-medical bills. 
        Critical Illness/Cancer: Lump-sum payout upon diagnosis of a specific severe condition. 
        Accident Insurance: Cash payouts for injuries like fractures, concussions, or ER visits. 
        Hospital Indemnity: Fixed cash payout per day or per admission when hospitalized. 
        Medigap (Medicare Supplement): Private policies that pay deductibles and coinsurance left over by Original Medicare.`
    },
    {
        id: "longterm",
        type: "Health",
        name: "Long-Term Care",
        description: `Coverage focused on chronic conditions, aging, and daily living assistance rather than acute medical treatment. 
        Long-Term Care (LTC) Insurance: Covers nursing homes, assisted living facilities, and in-home personal aides. 
        Hybrid Life/LTC Policies: Life insurance or annuities that allow you to tap into the death benefit early to pay for long-term care.`
    },
    {
        id: "temporary",
        type: "Health",
        name: "Temporary & Situational Care",
        description: `Short-duration policies built to cover specific timeframes or locations rather than year-round domestic living.
         Short-Term Medical: Temporary gap coverage (often 1 to 12 months) when between jobs or waiting for open enrollment.
         Travel Medical & Medical Evacuation: Emergency healthcare and emergency transport while traveling outside your home country. 
         Student & International Expat Plans: Tailored medical coverage for college students or people living abroad long-term.`
    }
];

function Health({ addToCart }) { // create Health component and receive addToCart function as prop from parent component
  return (
    <main className="health-container">
      <h1 className="title">Health Insurance</h1>

      <section className="health-list">
        {healthSubcategories.map((subcategory) => ( //loop through healthSubcategories array and creates InsuranceCard component for each subcategory
          <InsuranceCard //child component of Health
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

export default Health;
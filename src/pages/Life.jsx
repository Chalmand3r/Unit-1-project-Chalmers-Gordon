import InsuranceCard from "../components/InsuranceCard.jsx";
import { Link } from "react-router-dom";
import "../css/subcategory.css";

const lifeSubcategories = [ //an array of objects for all life subcagegories
    {
        id: "term",
        type: "Life",
        name: "Term Life",
        description: `Policies that provide pure death-benefit protection for a specific timeframe (typically 10, 15, 20, or 30 years) with no savings component. 
        Term: Both the premium and the death benefit stay the exact same for the entire term. 
        Decreasing Term: The death benefit drops over time often matched to a declining debt like a mortgage. 
        Renewable & Convertible Term: Allows you to renew coverage annually after the term ends or convert it into permanent life insurance without a new medical exam.`
    },
    {
        id: "permanent",
        type: "Life",
        name: "Permanent Life",
        description: `Policies designed to last your entire life while building a tax-deferred cash value account you can borrow against or withdraw from. 
        Whole Life: Offers fixed premiums, a guaranteed death benefit, and guaranteed, predictable cash value growth. 
        Universal Life (UL): Flexible premiums and adjustable death benefits, with cash value tied to a declared interest rate. 
        Indexed Universal Life: Cash value growth is linked to a stock market index (like the S&P 500) with downside protection floors and upside caps. 
        Variable Life / Variable Universal Life: Lets you invest the cash value directly into market sub-accounts (similar to mutual funds), carrying both higher growth potential and market risk. 
        Final Expense / Burial Insurance: Small whole life policies meant strictly to cover funeral costs and end-of-life bills.`
    },
    {
        id: "disability",
        type: "Life",
        name: "Disability Insurance",
        description: `Policies that replace a percentage of your earned income if an illness or injury prevents you from working. 
        Short-Term Disability: Covers temporary absences, typically 3 to 6 months, after a short waiting period of 0 to 14 days. 
        Long-Term Disability (LTD): Kicks in after STD ends (usually a 90- to 180-day waiting period) and can pay benefits for several years or up to retirement age. 
        Business Overhead Expense (BOE): Reimburses a business owner for fixed operating expenses (rent, utilities, staff salaries) while the owner is disabled.`

    },
    {
        id: "specialty",
        type: "Life",
        name: "Specialty & Situational Life Insurance",
        description: `Targeted policies built around specific causes of death, specific debts, or simplified underwriting. 
        Accidental Death & Dismemberment (AD&D): Pays out only if death or severe injury (like loss of limb or sight) results directly from a covered accident. 
        Credit Life & Credit Disability: Pays off or makes payments on a specific loan (auto, mortgage, personal loan) if you die or become disabled. 
        Group Life & Disability: Employer- or association-sponsored baseline coverage, often offered with no medical exam required. 
        Guaranteed Issue & Simplified Issue: Policies with no medical exam (and sometimes no health questions) designed for people with serious health conditions, usually with lower coverage caps.`
    },
    {
        id: "annuities",
        type: "Life",
        name: "Annuities & Retirement Planning",
        description: `While technically insurance contracts issued by life insurers, annuities protect against the risk of outliving your money rather than dying too soon. 
        Immediate vs. Deferred Annuities: Categorized by whether income payouts start right away or grow tax-deferred for a future date. 
        Fixed, Indexed, & Variable Annuities: Categorized by how the money grows—via a guaranteed fixed rate, a market index formula, or direct market sub-accounts.`
    },
];

function Life({ addToCart }) { // create Life component and receive addToCart function as prop from parent component
  return (
    <main className="life-container">
      <h1 className="title">Life Insurance</h1>

      <section className="life-list">
        {lifeSubcategories.map((subcategory) => ( //loop through lifeSubcategories array and creates InsuranceCard component for each subcategory
          <InsuranceCard //child component of Life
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

export default Life;
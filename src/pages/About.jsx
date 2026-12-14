import "../css/about.css";

function About() { //creates about component that can be used across multiple other files to access the about page
    return (
    <div className="about-container">
  <h1>About</h1>

  <h2>Who We Are</h2>
  <p>We are a team of professionals that want to educate individuals and families about their insurance options.</p>
  <h2>Our Mission</h2>
  <p>Insurance can be confusing for many people, and a lot of people dont know what they are paying for. We are aimed to help empower people with knowledge about their insurance coverage options.</p>
  <h2>What We Offer</h2>
  <p>We offer specialized insurance information, coverage analysis, and ongoing support to ensure our clients have the protection they need.</p>
    </div>
  );
}


export default About;
import styles from './About.module.css';

const About = () => {
  const guidelines = [
    "Respectful Communication: Always engage with fellow students respectfully, avoiding personal attacks or offensive language.",
    "Academic Integrity: Do not plagiarise or share copyrighted materials without proper attribution.",
    "Constructive Feedback: Provide feedback that is helpful and aimed at improving academic understanding.",
    "Privacy Awareness: Respect the privacy of others; do not share personal information without consent.",
    "No Spam or Self-Promotion: Keep posts relevant to academic discussion; avoid commercial advertising.",
    "Report Inappropriate Content: Use the report feature to flag content that violates community standards.",
    "Be Authentic: Use your real identity as registered with the institution to maintain trust."
  ];
  
  return (
    <div className={`${styles.about} fade-in`}>
      <section className={styles.purpose}>
        <h1>About Student Connect</h1>
        <p>
          Student Connect is a dedicated academic social engagement platform designed exclusively for 
          students. Unlike public social media platforms, 
          Student Connect is built around core educational values: professionalism, academic integrity, 
          and peer collaboration.
        </p>
        <p>
          Our platform provides a safe, focused environment where students can share ideas, collaborate on 
          academic projects, build professional networks, and engage meaningfully with course content and 
          fellow students across all campuses.
        </p>
      </section>
      
      <section className={styles.guidelines}>
        <h2>Community Guidelines</h2>
        <ul>
          {guidelines.map((guideline, index) => (
            <li key={index}>{guideline}</li>
          ))}
        </ul>
      </section>
      
      <section className={styles.contact}>
        <h2>Contact Information</h2>
        <div className={styles.contactDetails}>
          <p><strong>Email:</strong> <a href="mailto:connect@student.ac.za">connect@student.ac.za</a></p>
          <p><strong>Campus Location:</strong> 37 Bath Ave, Rosebank, Johannesburg, 2196</p>
          <p><strong>Support Hours:</strong> Monday - Sartuday, 08:00 AM to 16:00 PM</p>
          <p><strong>Phone:</strong> +27 12 345 6789</p>
        </div>
      </section>
    </div>
  );
};

export default About;

import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerSection}>
          <h3>Student Connect</h3>
          <p>Your Academic Social Engagement Platform</p>
        </div>
        <div className={styles.footerSection}>
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/feed">Feed</Link></li>
            <li><Link to="/profile">Profile</Link></li>
          </ul>
        </div>
        <div className={styles.footerSection}>
          <h4>Contact</h4>
          <p>Email: connect@student.ac.za</p>
          <p>Tel: +27 12 345 6789</p>
        </div>
        <div className={styles.footerBottom}>
          <p>&copy; {currentYear} Student Connect Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
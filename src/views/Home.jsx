import { useNavigate } from 'react-router-dom';
import styles from './Home.module.css';

const Home = () => {
  const navigate = useNavigate();
  
  const features = [
    {
      title: 'Connect with Peers',
      description: 'Build meaningful academic connections with fellow students across all campuses.',
    },
    {
      title: 'Share Academic Ideas',
      description: 'Post questions, share resources, and collaborate on academic projects in a focused environment.',
    },
    {
      title: 'Build Your Profile',
      description: 'Showcase your academic interests, skills, and achievements to the community.',
    }
  ];
  
  return (
    <div className={`${styles.home} fade-in`}>
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>Student Connect</h1>
        <p className={styles.heroSubtitle}>
          Your Academic Social Engagement Platform
        </p>
        <button 
          onClick={() => navigate('/signup')} 
          className="btn btn-primary"
        >
          Register Now
        </button>
      </section>
      
      <section className={styles.features}>
        <h2 className={styles.sectionTitle}>Platform Features</h2>
        <div className={styles.featureGrid}>
          {features.map((feature, index) => (
            <div key={index} className={styles.featureCard}>
              <div className={styles.featureIcon}>{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
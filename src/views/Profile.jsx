import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import styles from './Profile.module.css';

const Profile = () => {
  const { state } = useAppContext();
  const navigate = useNavigate();
  const user = state.user;
  
  if (!user) {
    return (
      <div className={styles.noProfile}>
        <h2>No Profile Found</h2>
        <p>Please register to create your profile.</p>
        <button onClick={() => navigate('/signup')} className="btn btn-primary">
          Register Now
        </button>
      </div>
    );
  }
  
  const getInitials = (fullName) => {
    return fullName ? fullName.charAt(0).toUpperCase() : '?';
  };
  
  return (
    <div className={`${styles.profile} fade-in`}>
      <div className={styles.profileContainer}>
        <div className={styles.profileHeader}>
          <div className={styles.avatar}>
            {getInitials(user.fullName)}
          </div>
          <h1>{user.fullName}</h1>
          <p className={styles.studentNumber}>Student #: {user.studentNumber}</p>
        </div>
        
        <div className={styles.profileInfo}>
          <div className={styles.infoCard}>
            <h3>Academic Information</h3>
            <div className={styles.infoRow}>
              <span className={styles.label}>Student Number:</span>
              <span>{user.studentNumber}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>University:</span>
              <span>{user.campus}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>Email:</span>
              <span>{user.email}</span>
            </div>
          </div>
          
          <div className={styles.infoCard}>
            <h3>Interests</h3>
            <div className={styles.interestTags}>
              {user.interests && user.interests.map(interest => (
                <span key={interest} className={styles.interestTag}>{interest}</span>
              ))}
            </div>
          </div>
          
          <div className={styles.infoCard}>
            <h3>Bio</h3>
            <p className={styles.bio}>{user.bio}</p>
          </div>
          
          <div className={styles.statsCard}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{state.posts.length}</span>
              <span className={styles.statLabel}>Posts</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>0</span>
              <span className={styles.statLabel}>Connections</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>0</span>
              <span className={styles.statLabel}>Groups</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
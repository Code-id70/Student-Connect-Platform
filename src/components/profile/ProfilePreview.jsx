import styles from './ProfilePreview.module.css';

const ProfilePreview = ({ fullName, bio, campus, interests }) => {
  return (
    <div className={styles.preview}>
      <h3>Live Profile Preview</h3>
      <div className={styles.previewCard}>
        <div className={styles.avatar}>
          {fullName ? fullName.charAt(0).toUpperCase() : '?'}
        </div>
        <h4>{fullName || "Your Name Will Appear Here"}</h4>
        <p className={styles.bio}>{bio || "Your bio will appear here as you type..."}</p>
        <p className={styles.campus}>
          <strong>University:</strong> {campus || "Not selected"}
        </p>
        <div className={styles.interestsSection}>
          <strong>Interests:</strong>
          <div className={styles.interestTags}>
            {interests && interests.length > 0 ? (
              interests.map(interest => (
                <span key={interest} className={styles.interestTag}>{interest}</span>
              ))
            ) : (
              <span className={styles.noInterests}>Select interests from the form</span>
            )}
          </div>
        </div>
      </div>
      <p className={styles.previewNote}>Preview updates in real-time as you type</p>
    </div>
  );
};

export default ProfilePreview;
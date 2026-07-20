import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext, ACTION_TYPES } from '../context/AppContext';
import ProfilePreview from '../components/profile/ProfilePreview';
import styles from './SignUp.module.css';

const SignUp = () => {
  const navigate = useNavigate();
  const { dispatch } = useAppContext();
  
  const [formData, setFormData] = useState({
    fullName: '',
    studentNumber: '',
    campus: '',
    email: '',
    password: '',
    confirmPassword: '',
    interests: [],
    bio: '',
    termsAccepted: false
  });
  
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitError, setSubmitError] = useState('');
  
  const campusOptions = [
    'University of Cape Town (UCT)',
    'University of the Witwatersrand (Wits)',
    'Stellenbosch University (SU)',
    'University of Johannesburg (UJ)',
    'University of Pretoria (UP)',
    'University of KwaZulu-Natal (UKZN)',
    'North-West University (NWU)',
    'University of South Africa (UNISA)',
    'University of the Western Cape (UWC)',
    'Rhodes University'
  ];
  
  const interestOptions = ['Programming', 'Design', 'Data Science', 'Networking', 'Cybersecurity'];
  
  const validateField = (name, value) => {
    let error = '';
    
    switch (name) {
      case 'fullName':
        if (!value.trim()) error = 'Full name is required';
        break;
      case 'studentNumber':
        if (!/^\d{6,}$/.test(value)) error = 'Student number must contain at least 6 digits';
        break;
      case 'campus':
        if (!value) error = 'Please select a university';
        break;
      case 'email':
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Valid email address required (e.g., name@domain.com)';
        break;
      case 'password':
        if (value.length < 8) error = 'Password must be at least 8 characters';
        else if (formData.confirmPassword && value !== formData.confirmPassword) {
          error = 'Passwords do not match';
        }
        break;
      case 'confirmPassword':
        if (value !== formData.password) error = 'Passwords do not match';
        break;
      case 'bio':
        if (value.length < 20) error = `Bio must be at least 20 characters (currently ${value.length})`;
        break;
      case 'interests':
        if (value.length === 0) error = 'Select at least one interest';
        break;
      case 'termsAccepted':
        if (!value) error = 'You must accept the Terms and Conditions';
        break;
      default:
        break;
    }
    
    setErrors(prev => ({ ...prev, [name]: error }));
    return error === '';
  };
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      if (name === 'interests') {
        const updatedInterests = checked
          ? [...formData.interests, value]
          : formData.interests.filter(interest => interest !== value);
        setFormData({ ...formData, interests: updatedInterests });
        if (touched[name]) validateField('interests', updatedInterests);
      } else if (name === 'termsAccepted') {
        setFormData({ ...formData, termsAccepted: checked });
        if (touched[name]) validateField('termsAccepted', checked);
      }
    } else {
      setFormData({ ...formData, [name]: value });
      if (touched[name]) validateField(name, value);
    }
  };
  
  const handleBlur = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? (name === 'interests' ? formData.interests : checked) : value;
    setTouched({ ...touched, [name]: true });
    validateField(name, fieldValue);
  };
  
  const validateForm = () => {
    const fieldsToValidate = ['fullName', 'studentNumber', 'campus', 'email', 'password', 'confirmPassword', 'bio', 'interests', 'termsAccepted'];
    let isValid = true;
    
    fieldsToValidate.forEach(field => {
      const fieldValue = field === 'interests' ? formData.interests : (field === 'termsAccepted' ? formData.termsAccepted : formData[field]);
      const isFieldValid = validateField(field, fieldValue);
      if (!isFieldValid) isValid = false;
    });
    
    return isValid;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError('');
    
    const allTouched = {};
    Object.keys(formData).forEach(key => {
      allTouched[key] = true;
    });
    setTouched(allTouched);
    
    if (validateForm()) {
      const userData = {
        fullName: formData.fullName,
        studentNumber: formData.studentNumber,
        campus: formData.campus,
        email: formData.email,
        interests: formData.interests,
        bio: formData.bio,
        registeredAt: new Date().toISOString()
      };
      
      dispatch({ type: ACTION_TYPES.REGISTER_USER, payload: userData });
      navigate('/profile');
    } else {
      setSubmitError('Please correct the errors above before submitting.');
    }
  };
  
  return (
    <div className={`${styles.signup} fade-in`}>
      <div className={styles.signupContainer}>
        <div className={styles.formSection}>
          <h1>Create Your Account</h1>
          <p className={styles.subtitle}>Join the Student Connect academic community</p>
          
          {submitError && <div className={styles.submitError}>{submitError}</div>}
          
          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.formGroup}>
              <label htmlFor="fullName">Full Name *</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                className={touched.fullName && errors.fullName ? styles.errorInput : ''}
              />
              {touched.fullName && errors.fullName && <span className={styles.errorMsg}>{errors.fullName}</span>}
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="studentNumber">Student Number * (minimum 6 digits)</label>
              <input
                type="text"
                id="studentNumber"
                name="studentNumber"
                value={formData.studentNumber}
                onChange={handleChange}
                onBlur={handleBlur}
                className={touched.studentNumber && errors.studentNumber ? styles.errorInput : ''}
              />
              {touched.studentNumber && errors.studentNumber && <span className={styles.errorMsg}>{errors.studentNumber}</span>}
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="campus">University *</label>
              <select
                id="campus"
                name="campus"
                value={formData.campus}
                onChange={handleChange}
                onBlur={handleBlur}
                className={touched.campus && errors.campus ? styles.errorInput : ''}
              >
                <option value="">Select a University</option>
                {campusOptions.map(campus => (
                  <option key={campus} value={campus}>{campus}</option>
                ))}
              </select>
              {touched.campus && errors.campus && <span className={styles.errorMsg}>{errors.campus}</span>}
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={touched.email && errors.email ? styles.errorInput : ''}
              />
              {touched.email && errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
            </div>
            
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="password">Password * (min 8 characters)</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={touched.password && errors.password ? styles.errorInput : ''}
                />
                {touched.password && errors.password && <span className={styles.errorMsg}>{errors.password}</span>}
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="confirmPassword">Confirm Password *</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={touched.confirmPassword && errors.confirmPassword ? styles.errorInput : ''}
                />
                {touched.confirmPassword && errors.confirmPassword && <span className={styles.errorMsg}>{errors.confirmPassword}</span>}
              </div>
            </div>
            
            <div className={styles.formGroup}>
              <label>Interests * (select at least one)</label>
              <div className={styles.checkboxGroup}>
                {interestOptions.map(interest => (
                  <label key={interest} className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      name="interests"
                      value={interest}
                      checked={formData.interests.includes(interest)}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    {interest}
                  </label>
                ))}
              </div>
              {touched.interests && errors.interests && <span className={styles.errorMsg}>{errors.interests}</span>}
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="bio">Short Bio * (minimum 20 characters)</label>
              <textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                onBlur={handleBlur}
                rows="4"
                className={touched.bio && errors.bio ? styles.errorInput : ''}
                placeholder="Tell us about your academic interests, goals and university experience..."
              ></textarea>
              {touched.bio && errors.bio && <span className={styles.errorMsg}>{errors.bio}</span>}
              {touched.bio && !errors.bio && formData.bio.length > 0 && (
                <span className={styles.charCount}>{formData.bio.length}/20+ characters</span>
              )}
            </div>
            
            <div className={styles.formGroup}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="termsAccepted"
                  checked={formData.termsAccepted}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                I accept the Terms and Conditions *
              </label>
              {touched.termsAccepted && errors.termsAccepted && <span className={styles.errorMsg}>{errors.termsAccepted}</span>}
            </div>
            
            <button type="submit" className="btn btn-primary">Register</button>
          </form>
        </div>
        
        <div className={styles.previewSection}>
          <ProfilePreview 
            fullName={formData.fullName}
            bio={formData.bio}
            campus={formData.campus}
            interests={formData.interests}
          />
        </div>
      </div>
    </div>
  );
};

export default SignUp;
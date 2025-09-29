import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { validationSchema } from './validationSchema';

const RegistrationForm = () => {
  const [experienceValue, setExperienceValue] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      fullname: '',
      email: '',
      password: '',
      age: '',
      birthdate: '',
      phone: '',
      website: '',
      country: '',
      gender: '',
      hobbies: [],
      experience: 0,
      favoriteColor: '#ff0000',
      profilePicture: null,
      bio: ''
    }
  });

  const onSubmit = (data) => {
    console.log('Form Data:', data);
    setShowSuccess(true);
    // Scroll to top to show success message
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    reset();
    setExperienceValue(0);
    setShowSuccess(false);
  };

  const handleExperienceChange = (e) => {
    setExperienceValue(e.target.value);
  };

  return (
    <div className="form-container">
      <h1>Registration Form</h1>
      <p>Please fill out all the fields below:</p>

      {showSuccess && (
        <div className="success-message">
          Form submitted successfully! All validations passed.
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        
        <div className="form-section">
          <div className="section-title">Personal Information</div>
          
          {/* Full Name */}
          <label htmlFor="fullname">Full Name: <span style={{color: 'red'}}>*</span></label>
          <input
            type="text"
            id="fullname"
            {...register('fullname')}
            placeholder="Enter your full name"
            className={errors.fullname ? 'error' : ''}
          />
          {errors.fullname && <span className="error-message">{errors.fullname.message}</span>}

          {/* Email */}
          <label htmlFor="email">Email Address: <span style={{color: 'red'}}>*</span></label>
          <input
            type="email"
            id="email"
            {...register('email')}
            placeholder="Enter your email"
            className={errors.email ? 'error' : ''}
          />
          {errors.email && <span className="error-message">{errors.email.message}</span>}

          {/* Password */}
          <label htmlFor="password">Password: <span style={{color: 'red'}}>*</span></label>
          <input
            type="password"
            id="password"
            {...register('password')}
            placeholder="Enter your password"
            className={errors.password ? 'error' : ''}
          />
          {errors.password && <span className="error-message">{errors.password.message}</span>}

          {/* Age */}
          <label htmlFor="age">Age: <span style={{color: 'red'}}>*</span></label>
          <input
            type="number"
            id="age"
            {...register('age')}
            min="1"
            max="120"
            placeholder="Enter your age"
            className={errors.age ? 'error' : ''}
          />
          {errors.age && <span className="error-message">{errors.age.message}</span>}

          {/* Date of Birth */}
          <label htmlFor="birthdate">Date of Birth: <span style={{color: 'red'}}>*</span></label>
          <input
            type="date"
            id="birthdate"
            {...register('birthdate')}
            className={errors.birthdate ? 'error' : ''}
          />
          {errors.birthdate && <span className="error-message">{errors.birthdate.message}</span>}
        </div>

        <div className="form-section">
          <div className="section-title">Contact Information</div>
          
          {/* Phone */}
          <label htmlFor="phone">Phone Number: <span style={{color: 'red'}}>*</span></label>
          <input
            type="tel"
            id="phone"
            {...register('phone')}
            placeholder="Enter your phone number"
            className={errors.phone ? 'error' : ''}
          />
          {errors.phone && <span className="error-message">{errors.phone.message}</span>}

          {/* Website */}
          <label htmlFor="website">Personal Website:</label>
          <input
            type="url"
            id="website"
            {...register('website')}
            placeholder="https://example.com"
            className={errors.website ? 'error' : ''}
          />
          {errors.website && <span className="error-message">{errors.website.message}</span>}

          {/* Country */}
          <label htmlFor="country">Country: <span style={{color: 'red'}}>*</span></label>
          <select
            id="country"
            {...register('country')}
            className={errors.country ? 'error' : ''}
          >
            <option value="">--Select a country--</option>
            <option value="usa">United States</option>
            <option value="canada">Canada</option>
            <option value="uk">United Kingdom</option>
            <option value="australia">Australia</option>
            <option value="germany">Germany</option>
            <option value="france">France</option>
            <option value="japan">Japan</option>
          </select>
          {errors.country && <span className="error-message">{errors.country.message}</span>}
        </div>

        <div className="form-section">
          <div className="section-title">Personal Preferences</div>
          
          {/* Gender */}
          <label>Gender: <span style={{color: 'red'}}>*</span></label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                {...register('gender')}
                value="male"
              />
              Male
            </label>
            <label>
              <input
                type="radio"
                {...register('gender')}
                value="female"
              />
              Female
            </label>
            <label>
              <input
                type="radio"
                {...register('gender')}
                value="other"
              />
              Other
            </label>
          </div>
          {errors.gender && <span className="error-message">{errors.gender.message}</span>}

          {/* Hobbies */}
          <label>Hobbies (select at least one): <span style={{color: 'red'}}>*</span></label>
          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                {...register('hobbies')}
                value="reading"
              />
              Reading
            </label>
            <label>
              <input
                type="checkbox"
                {...register('hobbies')}
                value="sports"
              />
              Sports
            </label>
            <label>
              <input
                type="checkbox"
                {...register('hobbies')}
                value="music"
              />
              Music
            </label>
            <label>
              <input
                type="checkbox"
                {...register('hobbies')}
                value="travel"
              />
              Travel
            </label>
          </div>
          {errors.hobbies && <span className="error-message">{errors.hobbies.message}</span>}

          {/* Experience Range */}
          <div className="range-container">
            <label htmlFor="experience">Years of Experience (0-20):</label>
            <input
              type="range"
              id="experience"
              {...register('experience')}
              min="0"
              max="20"
              onChange={handleExperienceChange}
            />
            <span className="range-value">{experienceValue} years</span>
          </div>

          {/* Favorite Color */}
          <label htmlFor="favoriteColor">Favorite Color:</label>
          <input
            type="color"
            id="favoriteColor"
            {...register('favoriteColor')}
          />
        </div>

        <div className="form-section">
          <div className="section-title">Additional Information</div>
          
          {/* Profile Picture */}
          <label htmlFor="profilePicture">Profile Picture:</label>
          <input
            type="file"
            id="profilePicture"
            {...register('profilePicture')}
            accept="image/*"
          />

          {/* Bio */}
          <label htmlFor="bio">Tell us about yourself: <span style={{color: 'red'}}>*</span></label>
          <textarea
            id="bio"
            {...register('bio')}
            rows="4"
            placeholder="Write a brief bio about yourself..."
            className={errors.bio ? 'error' : ''}
          />
          {errors.bio && <span className="error-message">{errors.bio.message}</span>}
        </div>

        {/* Buttons */}
        <div className="button-container">
          <button type="submit">Submit Registration</button>
          <button type="button" onClick={handleReset}>Clear Form</button>
        </div>

      </form>
    </div>
  );
};

export default RegistrationForm;
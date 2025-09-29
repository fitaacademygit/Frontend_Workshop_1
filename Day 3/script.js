// Update range value display
const experienceRange = document.getElementById('experience');
const experienceValue = document.getElementById('experience-value');

experienceRange.addEventListener('input', function() {
    experienceValue.textContent = this.value;
});

// Form validation functions
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorSpan = document.getElementById(fieldId + '-error');
    
    field.classList.add('error');
    field.classList.remove('success');
    errorSpan.textContent = message;
}

function showSuccess(fieldId) {
    const field = document.getElementById(fieldId);
    const errorSpan = document.getElementById(fieldId + '-error');
    
    field.classList.add('success');
    field.classList.remove('error');
    errorSpan.textContent = '';
}

function clearValidation(fieldId) {
    const field = document.getElementById(fieldId);
    const errorSpan = document.getElementById(fieldId + '-error');
    
    field.classList.remove('error', 'success');
    errorSpan.textContent = '';
}

// Validation functions
function validateFullName() {
    const fullname = document.getElementById('fullname').value.trim();
    
    if (fullname === '') {
        showError('fullname', 'Full name is required.');
        return false;
    }
    
    if (fullname.length < 2) {
        showError('fullname', 'Full name must be at least 2 characters long.');
        return false;
    }
    
    showSuccess('fullname');
    return true;
}

function validateEmail() {
    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email === '') {
        showError('email', 'Email address is required.');
        return false;
    }
    
    if (!emailRegex.test(email)) {
        showError('email', 'Please enter a valid email address.');
        return false;
    }
    
    showSuccess('email');
    return true;
}

function validatePassword() {
    const password = document.getElementById('password').value;
    
    if (password === '') {
        showError('password', 'Password is required.');
        return false;
    }
    
    if (password.length < 6) {
        showError('password', 'Password must be at least 6 characters long.');
        return false;
    }
    
    showSuccess('password');
    return true;
}

function validateAge() {
    const age = document.getElementById('age').value;
    
    if (age === '') {
        showError('age', 'Age is required.');
        return false;
    }
    
    if (age < 1 || age > 120) {
        showError('age', 'Age must be between 1 and 120.');
        return false;
    }
    
    showSuccess('age');
    return true;
}

function validateBirthdate() {
    const birthdate = document.getElementById('birthdate').value;
    
    if (birthdate === '') {
        showError('birthdate', 'Date of birth is required.');
        return false;
    }
    
    const today = new Date();
    const selectedDate = new Date(birthdate);
    
    if (selectedDate >= today) {
        showError('birthdate', 'Date of birth must be in the past.');
        return false;
    }
    
    showSuccess('birthdate');
    return true;
}

function validatePhone() {
    const phone = document.getElementById('phone').value.trim();
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    
    if (phone === '') {
        showError('phone', 'Phone number is required.');
        return false;
    }
    
    if (!phoneRegex.test(phone)) {
        showError('phone', 'Please enter a valid phone number.');
        return false;
    }
    
    showSuccess('phone');
    return true;
}

function validateWebsite() {
    const website = document.getElementById('website').value.trim();
    
    if (website === '') {
        clearValidation('website');
        return true; // Optional field
    }
    
    const urlRegex = /^https?:\/\/.+/;
    
    if (!urlRegex.test(website)) {
        showError('website', 'Please enter a valid URL (starting with http:// or https://).');
        return false;
    }
    
    showSuccess('website');
    return true;
}

function validateCountry() {
    const country = document.getElementById('country').value;
    
    if (country === '') {
        showError('country', 'Please select a country.');
        return false;
    }
    
    showSuccess('country');
    return true;
}

function validateGender() {
    const genderRadios = document.getElementsByName('gender');
    let isSelected = false;
    
    for (let radio of genderRadios) {
        if (radio.checked) {
            isSelected = true;
            break;
        }
    }
    
    const errorSpan = document.getElementById('gender-error');
    
    if (!isSelected) {
        errorSpan.textContent = 'Please select a gender.';
        return false;
    }
    
    errorSpan.textContent = '';
    return true;
}

function validateHobbies() {
    const hobbiesCheckboxes = document.getElementsByName('hobbies');
    let isSelected = false;
    
    for (let checkbox of hobbiesCheckboxes) {
        if (checkbox.checked) {
            isSelected = true;
            break;
        }
    }
    
    const errorSpan = document.getElementById('hobbies-error');
    
    if (!isSelected) {
        errorSpan.textContent = 'Please select at least one hobby.';
        return false;
    }
    
    errorSpan.textContent = '';
    return true;
}

function validateProfilePicture() {
    const profilePicture = document.getElementById('profile-picture');
    
    if (profilePicture.files.length === 0) {
        clearValidation('profile-picture');
        return true; // Optional field
    }
    
    const file = profilePicture.files[0];
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    if (file.size > maxSize) {
        showError('profile-picture', 'File size must be less than 5MB.');
        return false;
    }
    
    showSuccess('profile-picture');
    return true;
}

function validateBio() {
    const bio = document.getElementById('bio').value.trim();
    
    if (bio === '') {
        showError('bio', 'Bio is required.');
        return false;
    }
    
    if (bio.length < 10) {
        showError('bio', 'Bio must be at least 10 characters long.');
        return false;
    }
    
    if (bio.length > 500) {
        showError('bio', 'Bio must be less than 500 characters long.');
        return false;
    }
    
    showSuccess('bio');
    return true;
}

// Initialize event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add real-time validation
    document.getElementById('fullname').addEventListener('blur', validateFullName);
    document.getElementById('email').addEventListener('blur', validateEmail);
    document.getElementById('password').addEventListener('blur', validatePassword);
    document.getElementById('age').addEventListener('blur', validateAge);
    document.getElementById('birthdate').addEventListener('change', validateBirthdate);
    document.getElementById('phone').addEventListener('blur', validatePhone);
    document.getElementById('website').addEventListener('blur', validateWebsite);
    document.getElementById('country').addEventListener('change', validateCountry);
    document.getElementById('bio').addEventListener('blur', validateBio);
    document.getElementById('profile-picture').addEventListener('change', validateProfilePicture);

    // Add validation for radio buttons and checkboxes
    const genderRadios = document.getElementsByName('gender');
    for (let radio of genderRadios) {
        radio.addEventListener('change', validateGender);
    }

    const hobbiesCheckboxes = document.getElementsByName('hobbies');
    for (let checkbox of hobbiesCheckboxes) {
        checkbox.addEventListener('change', validateHobbies);
    }

    // Form submission validation
    document.getElementById('registrationForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Hide success message
        document.getElementById('success-message').style.display = 'none';
        
        // Run all validations
        const validations = [
            validateFullName(),
            validateEmail(),
            validatePassword(),
            validateAge(),
            validateBirthdate(),
            validatePhone(),
            validateWebsite(),
            validateCountry(),
            validateGender(),
            validateHobbies(),
            validateProfilePicture(),
            validateBio()
        ];
        
        // Check if all validations passed
        const isFormValid = validations.every(validation => validation === true);
        
        if (isFormValid) {
            document.getElementById('success-message').style.display = 'block';
            // Scroll to top to show success message
            document.querySelector('.form-container').scrollIntoView({ behavior: 'smooth' });
        } else {
            // Scroll to first error
            const firstError = document.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
        }
    });

    // Clear form validation on reset
    document.querySelector('input[type="reset"]').addEventListener('click', function() {
        // Clear all validation states
        const fields = ['fullname', 'email', 'password', 'age', 'birthdate', 'phone', 'website', 'country', 'profile-picture', 'bio'];
        fields.forEach(field => clearValidation(field));
        
        // Clear radio and checkbox errors
        document.getElementById('gender-error').textContent = '';
        document.getElementById('hobbies-error').textContent = '';
        
        // Hide success message
        document.getElementById('success-message').style.display = 'none';
        
        // Reset range value display
        experienceValue.textContent = '0';
    });
});
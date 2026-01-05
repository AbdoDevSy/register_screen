// Get DOM elements
const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const submitBtn = document.getElementById('submitBtn');

// Elements of error and success messages
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const confirmPasswordSuccess = document.getElementById('confirmPasswordSuccess');

// Regular expressions for verification
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Verification status for each field
const validationState = {
    name: 'empty',
    email: 'empty',
    password: 'empty',
    confirmPassword: 'empty'
};

// App setup
function init() {
    // Instant verification events while typing
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    passwordInput.addEventListener('input', validatePassword);
    confirmPasswordInput.addEventListener('input', validateConfirmPassword);

    // Focus and concentration events outside the field
    setupInputFocusEvents();

    // Verify the form upon submission
    form.addEventListener('submit', handleFormSubmit);
}

// Name validation function
function validateName() {
    const name = nameInput.value.trim();

    if (name === '') {
        updateValidationState('name', 'empty');
        showError(nameInput, nameError, 'يرجى إدخال الاسم الكامل');
        return false;
    } else if (name.length < 3) {
        updateValidationState('name', 'invalid');
        showError(nameInput, nameError, 'الاسم يجب أن يكون 3 أحرف على الأقل');
        return false;
    } else {
        updateValidationState('name', 'valid');
        showSuccess(nameInput);
        hideError(nameError);
        return true;
    }
}

// Email verification function
function validateEmail() {
    const email = emailInput.value.trim();

    if (email === '') {
        updateValidationState('email', 'empty');
        showError(emailInput, emailError, 'يرجى إدخال البريد الإلكتروني');
        return false;
    } else if (!emailRegex.test(email)) {
        updateValidationState('email', 'invalid');
        showError(emailInput, emailError, 'يرجى إدخال بريد إلكتروني صحيح');
        return false;
    } else {
        updateValidationState('email', 'valid');
        showSuccess(emailInput);
        hideError(emailError);
        return true;
    }
}

// Password verification function
function validatePassword() {
    const password = passwordInput.value;

    if (password === '') {
        updateValidationState('password', 'empty');
        showError(passwordInput, passwordError, 'يرجى إدخال كلمة المرور');
        return false;
    } else if (password.length < 8) {
        updateValidationState('password', 'invalid');
        showError(passwordInput, passwordError, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل');
        return false;
    } else {
        updateValidationState('password', 'valid');
        showSuccess(passwordInput);
        hideError(passwordError);

        // If the password confirmation field is not empty, check it again
        if (confirmPasswordInput.value !== '') {
            validateConfirmPassword();
        }
        return true;
    }
}

// Password confirmation verification function
function validateConfirmPassword() {
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (confirmPassword === '') {
        updateValidationState('confirmPassword', 'empty');
        showError(confirmPasswordInput, confirmPasswordError, 'يرجى تأكيد كلمة المرور');
        hideSuccess(confirmPasswordSuccess);
        return false;
    } else if (password !== confirmPassword) {
        updateValidationState('confirmPassword', 'invalid');
        showError(confirmPasswordInput, confirmPasswordError, 'كلمات المرور غير متطابقة');
        hideSuccess(confirmPasswordSuccess);
        return false;
    } else {
        updateValidationState('confirmPassword', 'valid');
        showSuccess(confirmPasswordInput);
        hideError(confirmPasswordError);
        showSuccessMessage(confirmPasswordSuccess, 'كلمات المرور متطابقة');
        return true;
    }
}

// Update verification status and change border color
function updateValidationState(field, state) {
    validationState[field] = state;
    const inputElement = document.getElementById(field);

    // Remove all categories associated with verification
    inputElement.classList.remove('empty', 'valid', 'invalid');

    // Add the appropriate category for the case
    if (state === 'empty') {
        inputElement.classList.add('empty');
    } else if (state === 'valid') {
        inputElement.classList.add('valid');
    } else if (state === 'invalid') {
        inputElement.classList.add('invalid');
    }
}

// Error message display function
function showError(inputElement, errorElement, message) {
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

// Function to hide error message
function hideError(errorElement) {
    errorElement.classList.remove('show');
}

// Function to display success and change border color
function showSuccess(inputElement) {
    // You don't need to do anything extra because updateValidationState takes care of changing the color
}

// Function to display success message
function showSuccessMessage(successElement, message) {
    successElement.textContent = message;
    successElement.classList.add('show');
}

// Function to hide success message
function hideSuccess(successElement) {
    successElement.classList.remove('show');
}

// Setting up focus events for fields
function setupInputFocusEvents() {
    const formInputs = document.querySelectorAll('.form-control');

    formInputs.forEach(input => {
        // When focusing on the field
        input.addEventListener('focus', function () {
            this.parentElement.parentElement.classList.add('focused');
        });

        // When focus is lost from the field
        input.addEventListener('blur', function () {
            this.parentElement.parentElement.classList.remove('focused');

            // Upon exiting the field, check if it contains a value
            if (this.value.trim() !== '') {
                const fieldId = this.id;

                // Calling the appropriate validation function for the field
                switch (fieldId) {
                    case 'name':
                        validateName();
                        break;
                    case 'email':
                        validateEmail();
                        break;
                    case 'password':
                        validatePassword();
                        break;
                    case 'confirmPassword':
                        validateConfirmPassword();
                        break;
                }
            }
        });
    });
}

// Verify the form upon submission
function handleFormSubmit(e) {
    e.preventDefault();

    // Check all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();

    // If all fields are correct
    if (isNameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid) {
        // Change the send button to indicate processing
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري إنشاء الحساب...';
        submitBtn.disabled = true;

        // Simulating data transmission to the server
        simulateServerRequest();
    } else {
        // Display a general message in case of errors
        alert('يرجى تصحيح الأخطاء في النموذج قبل الإرسال.');
        highlightInvalidFields();
    }
}

// Server request simulation
function simulateServerRequest() {
    setTimeout(() => {
        // Success Message
        showSuccessMessageOnForm('تم إنشاء الحساب بنجاح! سيتم توجيهك إلى صفحة الدخول.');

        // Reset the form
        form.reset();

        //Reset verification statuses
        resetValidationStates();

        // Reset the send button
        resetSubmitButton();
    }, 1500);
}

// Display a success message for the entire model
function showSuccessMessageOnForm(message) {
    // Creating a success message element
    const successAlert = document.createElement('div');
    successAlert.className = 'form-success-alert';
    successAlert.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;

    // Add the required styles
    successAlert.style.cssText = `
        background-color: rgba(46, 204, 113, 0.1);
        border: 2px solid #2ecc71;
        color: #27ae60;
        padding: 15px;
        border-radius: 10px;
        margin-bottom: 20px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 600;
        animation: fadeIn 0.5s ease;
    `;

    // Insert the message at the beginning of the form
    const formContainer = document.querySelector('.form-container');
    formContainer.insertBefore(successAlert, formContainer.firstChild);

    // Delete message after 5 seconds
    setTimeout(() => {
        successAlert.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => {
            successAlert.remove();
        }, 500);
    }, 5000);

    // Adding motion patterns
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeOut {
            from { opacity: 1; transform: translateY(0); }
            to { opacity: 0; transform: translateY(-10px); }
        }
    `;
    document.head.appendChild(style);
}

// Reset verification states
function resetValidationStates() {
    // Update all fields to "empty" status
    Object.keys(validationState).forEach(field => {
        validationState[field] = 'empty';
    });

    // Remove verification categories from all fields
    const allInputs = document.querySelectorAll('.form-control');
    allInputs.forEach(input => {
        input.classList.remove('empty', 'valid', 'invalid');
        input.classList.add('empty'); // Set default state
    });

    // Hide all error and success messages
    const allMessages = document.querySelectorAll('.error-message, .success-message');
    allMessages.forEach(message => {
        message.classList.remove('show');
    });
}

// Reset the send button
function resetSubmitButton() {
    submitBtn.innerHTML = '<i class="fas fa-user-plus"></i> إنشاء الحساب';
    submitBtn.disabled = false;
}

// Highlighting incorrect fields
function highlightInvalidFields() {
    // Adding a vibration effect to incorrect fields
    const invalidInputs = document.querySelectorAll('.form-control.invalid');

    invalidInputs.forEach(input => {
        input.style.animation = 'shake 0.5s ease';

        // Remove the vibration effect after it ends
        setTimeout(() => {
            input.style.animation = '';
        }, 500);
    });

    // Add vibration patterns if they are not already present
    if (!document.getElementById('shake-animation')) {
        const shakeStyle = document.createElement('style');
        shakeStyle.id = 'shake-animation';
        shakeStyle.textContent = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                20%, 40%, 60%, 80% { transform: translateX(5px); }
            }
        `;
        document.head.appendChild(shakeStyle);
    }
}

// Start the application when the page loads
document.addEventListener('DOMContentLoaded', init);
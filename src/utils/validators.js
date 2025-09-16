// Email validation
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

// Password validation (min 6 chars, at least one number and one letter)
export const validatePassword = (password) => {
  const re = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/
  return re.test(password)
}

// Form validation
export const validateForm = (formData) => {
  const errors = {}

  if (!formData.name?.trim()) {
    errors.name = 'Name is required'
  }

  if (!formData.email?.trim()) {
    errors.email = 'Email is required'
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email'
  }

  if (!formData.password) {
    errors.password = 'Password is required'
  } else if (!validatePassword(formData.password)) {
    errors.password = 'Password must be at least 6 characters with at least one letter and one number'
  }

  if (formData.confirmPassword && formData.password !== formData.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match'
  }

  return errors
}
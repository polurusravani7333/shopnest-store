// Checks the delivery form and returns an object of error messages.
// An empty object means the form is valid.
export function validateAddress(form) {
  const errors = {};

  if (form.name.trim().length < 3) {
    errors.name = "Enter your full name (at least 3 letters).";
  } else if (!/^[A-Za-z .]+$/.test(form.name.trim())) {
    errors.name = "Name can only contain letters, spaces and dots.";
  }

  if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
    errors.mobile = "Enter a 10-digit mobile number starting with 6, 7, 8 or 9.";
  }

  if (!form.house.trim()) errors.house = "Enter your house or flat number.";
  if (form.street.trim().length < 3) errors.street = "Enter your street or area.";
  if (form.city.trim().length < 2) errors.city = "Enter your city.";
  if (!form.state) errors.state = "Choose your state.";

  if (!/^[1-9]\d{5}$/.test(form.pincode.trim())) {
    errors.pincode = "Enter a 6-digit PIN code that doesn’t start with 0.";
  }

  return errors;
}

// OTP Utility Functions

export const generateOTP = () => {
  // Generate a 6-digit OTP
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const sendOTPWithEmailJS = async (email, otp) => {
  try {
    const emailjs = await import('@emailjs/browser');
    
    // Initialize EmailJS with your credentials
    // You'll need to replace these with your actual EmailJS credentials
    const serviceId = 'YOUR_EMAILJS_SERVICE_ID';
    const templateId = 'YOUR_EMAILJS_TEMPLATE_ID';
    const publicKey = 'YOUR_EMAILJS_PUBLIC_KEY';
    
    await emailjs.default.send(serviceId, templateId, {
      to_email: email,
      otp: otp,
      from_name: 'AyuCare'
    }, publicKey);
    
    return { success: true };
  } catch (error) {
    console.error('EmailJS Error:', error);
    return { success: false, error: error.message };
  }
};

// For development - simulate OTP sending (console log instead of email)
export const sendOTPLocal = (email, otp) => {
  console.log(`📧 Simulated OTP Email to ${email}: Your verification code is ${otp}`);
  // In a real implementation, this would be replaced with actual email sending
  return { success: true, simulated: true };
};

export const verifyOTP = (enteredOTP, storedOTP) => {
  return enteredOTP === storedOTP;
};

export const storeOTP = (email, otp) => {
  // Store OTP with timestamp (5 minute expiry)
  const otpData = {
    otp: otp,
    email: email,
    timestamp: Date.now(),
    expiry: Date.now() + 5 * 60 * 1000 // 5 minutes
  };
  localStorage.setItem('ayu_otp_data', JSON.stringify(otpData));
};

export const getStoredOTP = () => {
  const otpData = localStorage.getItem('ayu_otp_data');
  if (!otpData) return null;
  
  const parsed = JSON.parse(otpData);
  
  // Check if OTP has expired
  if (Date.now() > parsed.expiry) {
    localStorage.removeItem('ayu_otp_data');
    return null;
  }
  
  return parsed;
};

export const clearOTP = () => {
  localStorage.removeItem('ayu_otp_data');
};

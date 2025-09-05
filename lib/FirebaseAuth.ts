import { 
  signInWithPhoneNumber, 
  RecaptchaVerifier, 
  ConfirmationResult,
} from 'firebase/auth';
import { auth } from './Firebase';

declare global {
  interface Window {
    recaptchaVerifier?: RecaptchaVerifier;
    confirmationResult?:ConfirmationResult;
  }
}

class FirebasePhoneAuth {
  private recaptchaVerifier: RecaptchaVerifier | null = null;

  setupRecaptcha(containerId: string = 'recaptcha-container'): void {
    if (typeof window === 'undefined') return;
    
    if (window.recaptchaVerifier) {
      window.recaptchaVerifier.clear();
    }

    window.recaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
      size: 'invisible',
      callback: (response: any) => {
        console.log('reCAPTCHA solved'+response);
      },
      'expired-callback': () => {
        console.log('reCAPTCHA expired');
      }
    });

    this.recaptchaVerifier = window.recaptchaVerifier;
  }

  async sendOTP(phoneNumber: string): Promise<{ success: boolean; message: string; error?: any }> {
    try {
      if (!this.recaptchaVerifier) {
        this.setupRecaptcha();
      }

      const formattedNumber = phoneNumber.startsWith('+91') 
        ? phoneNumber 
        : `+91${phoneNumber.replace(/\D/g, '')}`;

      const confirmationResult = await signInWithPhoneNumber(
        auth, 
        formattedNumber, 
        this.recaptchaVerifier!
      );

      window.confirmationResult = confirmationResult;

      return {
        success: true,
        message: 'OTP sent successfully'
      };
    } catch (error: any) {
      console.error('Firebase OTP Error:', error);
      
      if (this.recaptchaVerifier) {
        this.recaptchaVerifier.clear();
        this.recaptchaVerifier = null;
      }

      let errorMessage = 'Failed to send OTP';
      
      if (error.code === 'auth/invalid-phone-number') {
        errorMessage = 'Invalid phone number format';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Too many requests. Please try again later';
      } else if (error.code === 'auth/quota-exceeded') {
        errorMessage = 'SMS quota exceeded. Please try again tomorrow';
      }

      return {
        success: false,
        message: errorMessage,
        error: error
      };
    }
  }

  async verifyOTP(otp: string): Promise<{ success: boolean; message: string; user?: any; error?: any }> {
    try {
      if (!window.confirmationResult) {
        return {
          success: false,
          message: 'No OTP request found. Please request OTP first'
        };
      }

      const result = await window.confirmationResult.confirm(otp);
      const user = result.user;

      return {
        success: true,
        message: 'Phone number verified successfully',
        user: {
          uid: user.uid,
          phoneNumber: user.phoneNumber,
          verified: true
        }
      };
    } catch (error: any) {
      console.error('Firebase OTP Verification Error:', error);
      
      let errorMessage = 'Invalid OTP';
      
      if (error.code === 'auth/invalid-verification-code') {
        errorMessage = 'Invalid verification code';
      } else if (error.code === 'auth/code-expired') {
        errorMessage = 'OTP has expired. Please request a new one';
      }

      return {
        success: false,
        message: errorMessage,
        error: error
      };
    }
  }

  async resendOTP(phoneNumber: string): Promise<{ success: boolean; message: string; error?: any }> {
    if (this.recaptchaVerifier) {
      this.recaptchaVerifier.clear();
      this.recaptchaVerifier = null;
    }
    
    if (window.recaptchaVerifier) {
      window.recaptchaVerifier.clear();
    }

    return this.sendOTP(phoneNumber);
  }

  clearRecaptcha(): void {
    if (this.recaptchaVerifier) {
      this.recaptchaVerifier.clear();
      this.recaptchaVerifier = null;
    }
    
    if (window.recaptchaVerifier) {
      window.recaptchaVerifier.clear();
      delete window.recaptchaVerifier;
    }
    
    if (window.confirmationResult) {
      delete window.confirmationResult;
    }
  }
}

export const firebasePhoneAuth = new FirebasePhoneAuth();
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2 } from 'lucide-react';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

type Step = 'initial' | 'signin_email' | 'signin_verification' | 'personal' | 'verification' | 'subscription' | 'payment' | 'success';

export function JoinModal({ isOpen, onClose, onSuccess }: JoinModalProps) {
  const [step, setStep] = useState<Step>('initial');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    linkedin: ''
  });
  const [verificationCode, setVerificationCode] = useState('');
  const [verificationError, setVerificationError] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual'>('monthly');

  const [validDate, setValidDate] = useState('');

  const handlePersonalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('verification');
  };

  const handleVerificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verificationCode === '123456') {
      setVerificationError(false);
      setStep('subscription');
    } else {
      setVerificationError(true);
    }
  };

  const handleSubscriptionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
  };

  useEffect(() => {
    if (step === 'success') {
      const timer = setTimeout(() => {
        if (onSuccess) onSuccess();
        window.location.href = 'https://grchub-eu.ai.studio/';
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [step, onSuccess]);

  const handleSignInEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('signin_verification');
  };

  const handleSignInVerificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verificationCode === '123456') {
      setVerificationError(false);
      if (onSuccess) {
        onSuccess();
      }
      resetAndClose();
    } else {
      setVerificationError(true);
    }
  };

  const resetAndClose = () => {
    onClose();
    setTimeout(() => {
      setStep('initial');
      setFormData({ fullName: '', email: '', phone: '', linkedin: '' });
      setVerificationCode('');
      setVerificationError(false);
      setSelectedPlan('monthly');
      setValidDate('');
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={resetAndClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col max-h-[90vh]"
          >
            <button
              onClick={resetAndClose}
              className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-white border-2 border-black rounded-full hover:bg-gray-100 transition-colors shrink-0"
            >
              <X className="w-5 h-5 text-black" />
            </button>

            <div className="p-8 overflow-y-auto">
              {step === 'initial' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <h3 className="text-2xl font-black text-black uppercase mb-2">Welcome</h3>
                  <p className="text-gray-600 font-medium mb-6">Choose how you want to proceed.</p>
                  
                  <div className="space-y-4">
                    <button
                      onClick={() => setStep('signin_email')}
                      className="w-full py-4 bg-[#2dd4bf] text-black font-black uppercase rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[4px] active:translate-x-[4px] active:shadow-none transition-all"
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => setStep('personal')}
                      className="w-full py-4 bg-[#7c3aed] text-white font-black uppercase rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[4px] active:translate-x-[4px] active:shadow-none transition-all"
                    >
                      Sign Up
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 'signin_email' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <h3 className="text-2xl font-black text-black uppercase mb-2">Sign In</h3>
                  <p className="text-gray-600 font-medium mb-6">Enter your email address to receive a login code.</p>
                  
                  <form onSubmit={handleSignInEmailSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-black uppercase mb-1">Email Address</label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-3 bg-gray-50 border-2 border-black rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black/20 transition-all font-medium"
                        placeholder="john@example.com"
                      />
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full mt-4 py-4 bg-[#7c3aed] text-white font-black uppercase rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[4px] active:translate-x-[4px] active:shadow-none transition-all"
                    >
                      Send Code
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep('initial')}
                      className="w-full mt-2 py-3 text-gray-500 font-bold hover:text-black transition-colors"
                    >
                      Back
                    </button>
                  </form>
                </motion.div>
              )}

              {step === 'signin_verification' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <h3 className="text-2xl font-black text-black uppercase mb-2">Verify Login</h3>
                  <p className="text-gray-600 font-medium mb-6">
                    We sent a login code to <span className="font-bold text-black">{formData.email}</span>. 
                    <br/><span className="text-sm text-gray-500">(For testing, use code: 123456)</span>
                  </p>
                  
                  <form onSubmit={handleSignInVerificationSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-black uppercase mb-1">Login Code</label>
                      <input
                        required
                        type="text"
                        maxLength={6}
                        value={verificationCode}
                        onChange={(e) => {
                          setVerificationCode(e.target.value);
                          setVerificationError(false);
                        }}
                        className={`w-full px-4 py-3 bg-gray-50 border-2 ${verificationError ? 'border-red-500 bg-red-50' : 'border-black'} rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black/20 transition-all font-bold text-center tracking-widest text-2xl`}
                        placeholder="------"
                      />
                      {verificationError && (
                        <p className="text-red-500 text-sm font-bold mt-2">Invalid code. Please use 123456.</p>
                      )}
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full mt-4 py-4 bg-[#2dd4bf] text-black font-black uppercase rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[4px] active:translate-x-[4px] active:shadow-none transition-all"
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep('signin_email')}
                      className="w-full mt-2 py-3 text-gray-500 font-bold hover:text-black transition-colors"
                    >
                      Back
                    </button>
                  </form>
                </motion.div>
              )}

              {step === 'personal' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <h3 className="text-2xl font-black text-black uppercase mb-2">Create Account</h3>
                  <p className="text-gray-600 font-medium mb-6">Enter your details to join the platform.</p>
                  
                  <form onSubmit={handlePersonalSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-black uppercase mb-1">Full Name</label>
                      <input
                        required
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        className="w-full px-4 py-3 bg-gray-50 border-2 border-black rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black/20 transition-all font-medium"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-black uppercase mb-1">Email Address</label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-3 bg-gray-50 border-2 border-black rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black/20 transition-all font-medium"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-black uppercase mb-1">Phone Number <span className="text-gray-500 text-xs normal-case">(for passkey)</span></label>
                      <input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-4 py-3 bg-gray-50 border-2 border-black rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black/20 transition-all font-medium"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-black uppercase mb-1">LinkedIn URL</label>
                      <input
                        required
                        type="url"
                        value={formData.linkedin}
                        onChange={(e) => setFormData({...formData, linkedin: e.target.value})}
                        className="w-full px-4 py-3 bg-gray-50 border-2 border-black rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black/20 transition-all font-medium"
                        placeholder="https://linkedin.com/in/johndoe"
                      />
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full mt-4 py-4 bg-[#7c3aed] text-white font-black uppercase rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[4px] active:translate-x-[4px] active:shadow-none transition-all"
                    >
                      Continue
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep('initial')}
                      className="w-full mt-2 py-3 text-gray-500 font-bold hover:text-black transition-colors"
                    >
                      Back
                    </button>
                  </form>
                </motion.div>
              )}

              {step === 'verification' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <h3 className="text-2xl font-black text-black uppercase mb-2">Verify Email</h3>
                  <p className="text-gray-600 font-medium mb-6">
                    We sent a verification code to <span className="font-bold text-black">{formData.email}</span>. 
                    <br/><span className="text-sm text-gray-500">(For testing, use code: 123456)</span>
                  </p>
                  
                  <form onSubmit={handleVerificationSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-black uppercase mb-1">Verification Code</label>
                      <input
                        required
                        type="text"
                        maxLength={6}
                        value={verificationCode}
                        onChange={(e) => {
                          setVerificationCode(e.target.value);
                          setVerificationError(false);
                        }}
                        className={`w-full px-4 py-3 bg-gray-50 border-2 ${verificationError ? 'border-red-500 bg-red-50' : 'border-black'} rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black/20 transition-all font-bold text-center tracking-widest text-2xl`}
                        placeholder="------"
                      />
                      {verificationError && (
                        <p className="text-red-500 text-sm font-bold mt-2">Invalid code. Please use 123456.</p>
                      )}
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full mt-4 py-4 bg-[#2dd4bf] text-black font-black uppercase rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[4px] active:translate-x-[4px] active:shadow-none transition-all"
                    >
                      Verify Code
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep('personal')}
                      className="w-full mt-2 py-3 text-gray-500 font-bold hover:text-black transition-colors"
                    >
                      Back
                    </button>
                  </form>
                </motion.div>
              )}

              {step === 'subscription' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <h3 className="text-2xl font-black text-black uppercase mb-2">Choose Plan</h3>
                  <p className="text-gray-600 font-medium mb-6">Select your subscription to complete registration.</p>
                  
                  <form onSubmit={handleSubscriptionSubmit} className="space-y-4">
                    
                    <label 
                      className={`block relative p-5 border-2 rounded-xl cursor-pointer transition-all ${selectedPlan === 'monthly' ? 'border-black bg-[#ffdc58] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : 'border-gray-200 bg-white hover:border-black'}`}
                    >
                      <input 
                        type="radio" 
                        name="plan" 
                        value="monthly"
                        checked={selectedPlan === 'monthly'}
                        onChange={() => setSelectedPlan('monthly')}
                        className="sr-only" 
                      />
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-black text-xl text-black uppercase">Monthly</h4>
                          <p className="text-black/70 font-medium text-sm mt-1">Billed every month</p>
                        </div>
                        <div className="text-right">
                          <span className="text-2xl font-black text-black">€29</span>
                          <span className="text-sm font-bold text-black/70">/mo</span>
                        </div>
                      </div>
                    </label>

                    <label 
                      className={`block relative p-5 border-2 rounded-xl cursor-pointer transition-all ${selectedPlan === 'annual' ? 'border-black bg-[#2dd4bf] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : 'border-gray-200 bg-white hover:border-black'}`}
                    >
                      <input 
                        type="radio" 
                        name="plan" 
                        value="annual"
                        checked={selectedPlan === 'annual'}
                        onChange={() => setSelectedPlan('annual')}
                        className="sr-only" 
                      />
                      <div className="absolute -top-3 right-4 bg-[#ff6b6b] text-white text-xs font-black px-2 py-1 rounded-md border-2 border-black">
                        SAVE 14%
                      </div>
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-black text-xl text-black uppercase">Annual</h4>
                          <p className="text-black/70 font-medium text-sm mt-1">Billed once a year</p>
                        </div>
                        <div className="text-right">
                          <span className="text-2xl font-black text-black">€299</span>
                          <span className="text-sm font-bold text-black/70">/yr</span>
                        </div>
                      </div>
                    </label>

                    <div className="mt-6 p-5 bg-gray-50 border-2 border-black rounded-xl">
                      <h5 className="font-black text-black uppercase mb-3">What's included in your plan:</h5>
                      <ul className="space-y-3 text-sm font-bold text-gray-700">
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#2dd4bf] shrink-0" />
                          <span><span className="text-black">Full access to all GRC training modules</span> – from basics to advanced scenarios.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#2dd4bf] shrink-0" />
                          <span><span className="text-black">Real-time regulatory updates</span> – instantly informed about GDPR, CCPA, and ISO standards changes.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#2dd4bf] shrink-0" />
                          <span><span className="text-black">Advanced risk modeling</span> – identify threats in advance and map out risk profiles.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#2dd4bf] shrink-0" />
                          <span><span className="text-black">Audit documentation templates</span> – organize necessary evidence for internal and external audits easily.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#2dd4bf] shrink-0" />
                          <span><span className="text-black">Community forum access</span> – connect with other GRC professionals and share experiences.</span>
                        </li>
                      </ul>
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full mt-6 py-4 bg-[#ff6b6b] text-white font-black uppercase rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[4px] active:translate-x-[4px] active:shadow-none transition-all"
                    >
                      Proceed to Payment
                    </button>
                  </form>
                </motion.div>
              )}

              {step === 'payment' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <h3 className="text-2xl font-black text-black uppercase mb-2">Payment Details</h3>
                  <p className="text-gray-600 font-medium mb-6">Enter your card information to complete the purchase.</p>
                  
                  <form onSubmit={handlePaymentSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-black uppercase mb-1">Card Holder Name</label>
                      <input
                        required
                        type="text"
                        className="w-full px-4 py-3 bg-gray-50 border-2 border-black rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black/20 transition-all font-medium"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-black uppercase mb-1">Card Number</label>
                      <input
                        required
                        type="text"
                        maxLength={19}
                        className="w-full px-4 py-3 bg-gray-50 border-2 border-black rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black/20 transition-all font-medium font-mono"
                        placeholder="0000 0000 0000 0000"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-black uppercase mb-1">Valid Date</label>
                        <input
                          required
                          type="text"
                          maxLength={5}
                          value={validDate}
                          onChange={(e) => {
                            let val = e.target.value.replace(/\D/g, '');
                            if (val.length > 2) {
                              val = `${val.slice(0, 2)}/${val.slice(2, 4)}`;
                            }
                            setValidDate(val);
                          }}
                          className="w-full px-4 py-3 bg-gray-50 border-2 border-black rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black/20 transition-all font-medium font-mono"
                          placeholder="MM/YY"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-black uppercase mb-1">CVV</label>
                        <input
                          required
                          type="text"
                          maxLength={4}
                          className="w-full px-4 py-3 bg-gray-50 border-2 border-black rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black/20 transition-all font-medium font-mono"
                          placeholder="123"
                        />
                      </div>
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full mt-6 py-4 bg-[#ff6b6b] text-white font-black uppercase rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[4px] active:translate-x-[4px] active:shadow-none transition-all"
                    >
                      Complete Payment
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep('subscription')}
                      className="w-full mt-2 py-3 text-gray-500 font-bold hover:text-black transition-colors"
                    >
                      Back
                    </button>
                  </form>
                </motion.div>
              )}

              {step === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-6"
                >
                  <div className="w-16 h-16 bg-[#2dd4bf] border-2 border-black rounded-full flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <CheckCircle2 className="w-8 h-8 text-black" />
                  </div>
                  <h3 className="text-3xl font-black text-black uppercase mb-4">Welcome Aboard!</h3>
                  <p className="text-gray-600 font-medium mb-8">
                    Your subscription has been activated successfully. You will be redirected to the dashboard in a few seconds...
                  </p>
                  <button
                    onClick={() => {
                      if (onSuccess) onSuccess();
                      window.location.href = 'https://grchub-eu.ai.studio/';
                    }}
                    className="w-full py-4 bg-black text-white font-black uppercase rounded-xl border-2 border-black hover:bg-gray-800 transition-colors"
                  >
                    Go to Dashboard
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

import { useState } from "react";
import svgPaths from "../imports/svg-xgf5k499t9";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./custom/Dialog";
import { Input } from "./custom/Input";
import { Label } from "./custom/Label";
import { Button } from "./custom/Button";
import { useToast } from "./custom/Toast";

export function LoginPage({ onLogin }) {
  const [selectedType, setSelectedType] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showSignUp, setShowSignUp] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [signUpName, setSignUpName] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const toast = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      toast.success("Login successful!");
      onLogin(selectedType, email);
    } else {
      toast.error("Please enter email and password");
    }
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    if (signUpEmail && signUpPassword && signUpName) {
      toast.success("Account created successfully!");
      setShowSignUp(false);
      setEmail(signUpEmail);
      // Auto login after signup
      setTimeout(() => {
        onLogin(selectedType, signUpEmail);
      }, 500);
    } else {
      toast.error("Please fill in all fields");
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (resetEmail) {
      toast.success("Password reset link sent to " + resetEmail);
      setShowForgotPassword(false);
      setResetEmail("");
    } else {
      toast.error("Please enter your email");
    }
  };

  return (
    <div className="bg-white box-border content-stretch flex items-center justify-center px-0 py-[267.5px] relative size-full">
      <div className="backdrop-blur-[10px] backdrop-filter bg-[rgba(255,255,255,0.95)] box-border content-stretch flex flex-col gap-[32px] items-start max-w-[450px] px-[40px] py-[48px] relative rounded-[20px] shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)] shrink-0 w-[450px]">
        
        {/* Header */}
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
          <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full">
            <div className="flex flex-col font-['Inter:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[40px] text-center text-neutral-500 w-full">
              <p className="leading-[normal]">Register/Login</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
            <div className="flex flex-col font-['Inter:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15.2px] text-center text-gray-500 w-full">
              <p className="leading-[normal]">Online Course Management System</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="h-[417px] relative shrink-0 w-full">
          {/* User Type Selection */}
          <div className="absolute content-stretch flex gap-[16px] items-start justify-center left-0 right-0 top-0">
            <button
              type="button"
              onClick={() => setSelectedType("student")}
              className={`basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative self-stretch shrink-0 ${
                selectedType === "student" ? "bg-[rgba(102,126,234,0.05)]" : "bg-[rgba(255,255,255,0.9)]"
              } rounded-[12px] border-2 ${
                selectedType === "student" ? "border-neutral-500" : "border-gray-200"
              } border-solid`}
            >
              <div className="box-border content-stretch flex flex-col items-center pb-[19px] pt-[18px] px-[18px] relative w-full">
                <div className="box-border content-stretch flex flex-col h-[32px] items-start pb-[8px] pt-0 px-0 relative shrink-0 w-[24px]">
                  <div className="content-stretch flex flex-col items-center overflow-clip relative shrink-0 size-[24px]">
                    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[24px]">
                      <div className="absolute inset-[15%_15%_10%_15%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 18">
                          <path d={svgPaths.p3c894d00} fill="var(--fill-0, black)" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col font-['Inter:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-center text-nowrap">
                  <p className="leading-[normal] whitespace-pre">Student</p>
                </div>
              </div>
            </button>
            
            <button
              type="button"
              onClick={() => setSelectedType("educator")}
              className={`basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative self-stretch shrink-0 ${
                selectedType === "educator" ? "bg-[rgba(102,126,234,0.05)]" : "bg-[rgba(255,255,255,0.9)]"
              } rounded-[12px] border-2 ${
                selectedType === "educator" ? "border-neutral-500" : "border-gray-200"
              } border-solid`}
            >
              <div className="box-border content-stretch flex flex-col items-center pb-[19px] pt-[18px] px-[18px] relative w-full">
                <div className="box-border content-stretch flex flex-col h-[32px] items-start pb-[8px] pt-0 px-0 relative shrink-0 w-[24px]">
                  <div className="content-stretch flex flex-col items-center opacity-70 overflow-clip relative shrink-0 size-[24px]">
                    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[24px]">
                      <div className="absolute inset-[10%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                          <path clipRule="evenodd" d={svgPaths.p3e34e000} fill="var(--fill-0, black)" fillRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col font-['Inter:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-center text-nowrap">
                  <p className="leading-[normal] whitespace-pre">Educator</p>
                </div>
              </div>
            </button>
          </div>

          {/* Email Field */}
          <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 right-0 top-[110px]">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <div className="flex flex-col font-['Inter:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15.2px] text-gray-700 w-full">
                <p className="leading-[normal]">Email Address</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.9)] relative rounded-[12px] shrink-0 w-full border-2 border-gray-200 border-solid">
              <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
                <div className="box-border content-stretch flex items-start justify-center p-[18px] relative w-full">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="box-border content-stretch flex flex-col items-start overflow-clip pb-px pt-0 px-0 relative shrink-0 w-full bg-transparent outline-none font-['Arial:Narrow',sans-serif] text-[#757575] text-[16px]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Password Field */}
          <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 right-0 top-[213px]">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <div className="flex flex-col font-['Inter:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15.2px] text-gray-700 w-full">
                <p className="leading-[normal]">Password</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.9)] relative rounded-[12px] shrink-0 w-full border-2 border-gray-200 border-solid">
              <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
                <div className="box-border content-stretch flex items-start justify-center p-[18px] relative w-full">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="box-border content-stretch flex flex-col items-start overflow-clip pb-px pt-0 px-0 relative shrink-0 w-full bg-transparent outline-none font-['Arial:Narrow',sans-serif] text-[#757575] text-[16px]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="absolute content-stretch flex flex-col items-end left-0 right-0 top-[316px]">
            <div className="content-stretch flex items-start justify-end relative shrink-0">
              <button 
                type="button" 
                onClick={() => setShowForgotPassword(true)}
                className="flex flex-col font-['Inter:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14.4px] text-neutral-500 text-nowrap text-right hover:underline"
              >
                <p className="leading-[normal] whitespace-pre">Forgot Password?</p>
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="absolute bg-neutral-500 box-border content-stretch flex items-center justify-center left-0 overflow-clip pb-[17px] pt-[16px] px-[16px] right-0 rounded-[12px] top-[364px] hover:bg-neutral-600 transition-colors"
          >
            <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[17.6px] text-center text-nowrap text-white">
              <p className="leading-[normal] whitespace-pre">Sign In</p>
            </div>
          </button>
        </form>

        {/* Sign Up Link */}
        <div className="box-border content-stretch flex items-start justify-center pb-px pt-0 px-0 relative shrink-0 w-full">
          <div className="flex flex-col font-['Inter:Regular',sans-serif] justify-center leading-[0] mr-[-5.684e_-14px] not-italic relative shrink-0 text-[16px] text-center text-gray-500 text-nowrap">
            <p className="leading-[normal] whitespace-pre">{`Don't have an account? `}</p>
          </div>
          <button 
            type="button" 
            onClick={() => setShowSignUp(true)}
            className="box-border content-stretch flex items-start justify-center mr-[-5.684e_-14px] relative shrink-0"
          >
            <div className="flex flex-col font-['Inter:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-neutral-500 text-nowrap hover:underline">
              <p className="leading-[normal] whitespace-pre">Sign Up</p>
            </div>
          </button>
        </div>
      </div>

      {/* Sign Up Dialog */}
      <Dialog open={showSignUp} onOpenChange={setShowSignUp}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create an Account</DialogTitle>
            <DialogDescription>
              Sign up as a {selectedType} to get started with the Course Management System.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSignUp} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="signup-name">Full Name</Label>
              <Input
                id="signup-name"
                type="text"
                value={signUpName}
                onChange={(e) => setSignUpName(e.target.value)}
                placeholder="Enter your full name"
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="signup-email">Email Address</Label>
              <Input
                id="signup-email"
                type="email"
                value={signUpEmail}
                onChange={(e) => setSignUpEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="signup-password">Password</Label>
              <Input
                id="signup-password"
                type="password"
                value={signUpPassword}
                onChange={(e) => setSignUpPassword(e.target.value)}
                placeholder="Create a password"
              />
            </div>
            <Button type="submit" style={{ width: '100%' }}>
              Create Account
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Forgot Password Dialog */}
      <Dialog open={showForgotPassword} onOpenChange={setShowForgotPassword}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Reset Password</DialogTitle>
            <DialogDescription>
              Enter your email address and we'll send you a link to reset your password.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleForgotPassword} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="reset-email">Email Address</Label>
              <Input
                id="reset-email"
                type="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>
            <Button type="submit" style={{ width: '100%' }}>
              Send Reset Link
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

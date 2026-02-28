import React from "react";
import { useForm, ValidationError } from "@formspree/react";

const Contact: React.FC = () => {
  const [state, handleSubmit] = useForm(import.meta.env.VITE_FORMSPREE_ID);

  const SuccessDialog = () => (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-2xl p-8 max-w-md w-full border border-gray-700 animate-scale-in">
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-3">Message Sent Successfully!</h2>
          <p className="text-gray-300 mb-6">
            Thank you for reaching out. I'll get back to you as soon as possible.
          </p>
          
          <button
            onClick={() => window.location.reload()}
            className="bg-white text-black font-bold py-3 px-8 rounded-lg hover:bg-gray-200 transition-colors w-full"
          >
            Send Another Message
          </button>
          
          <button
            onClick={() => window.location.href = "/"}
            className="mt-3 border border-gray-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-gray-800 transition-colors w-full"
          >
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );

  if (state.succeeded) {
    return <SuccessDialog />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-gray-400 text-lg max-w-lg mx-auto">
            Have questions or feedback? Send us a message and we'll get back to you as soon as possible.
          </p>
        </div>

        {/* Contact Form */}
        <div className="rounded-2xl p-8 border border-gray-700">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-white mb-2 font-medium">
                Your Name <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                type="text"
                name="name"
                required
                placeholder="Enter your full name"
                className="w-full p-4 bg-gray-900 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-red-700 transition-colors placeholder:text-gray-500"
              />
              <ValidationError prefix="Name" field="name" errors={state.errors} className="mt-2 text-red-500 text-sm" />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-white mb-2 font-medium">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                placeholder="Enter your email address"
                className="w-full p-4 bg-gray-900 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-red-700 transition-colors placeholder:text-gray-500"
              />
              <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-2 text-red-500 text-sm" />
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="message" className="block text-white mb-2 font-medium">
                Your Message <span className="text-red-500">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                placeholder="Tell us what's on your mind..."
                className="w-full p-4 bg-gray-900 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-red-700 transition-colors placeholder:text-gray-500 resize-none"
              />
              <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-2 text-red-500 text-sm" />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={state.submitting}
                className={`w-full py-4 font-bold rounded-lg transition-all duration-300 flex items-center justify-center gap-3 ${
                  state.submitting
                    ? "bg-gray-700 cursor-not-allowed text-gray-400"
                    : "bg-white text-black hover:bg-gray-200 hover:scale-[1.02] active:scale-95"
                }`}
              >
                {state.submitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending Message...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                    </svg>
                    Send Message
                  </>
                )}
              </button>
            </div>

            {state.errors && Object.keys(state.errors).length > 0 && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                <p className="text-red-400 text-sm">
                  Please fix the errors above before submitting.
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
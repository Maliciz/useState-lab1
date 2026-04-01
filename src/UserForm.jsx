import React, { useState } from 'react';

const UserForm = () => {
  // 1. State Management: Use a single object formData with useState
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    groupCode: '',
    email: ''
  });

  // 4. Handling Changes: Reusable handleChange function
  const handleChange = (e) => {
    const { name, value } = e.target;
    // Uses the spread operator and computed property names to update state
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-8 sm:p-12 bg-gray-900/50 backdrop-blur-2xl border border-white/5 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row gap-12 sm:gap-16">
      {/* Form Section */}
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-primary-accent to-rose-400">
          Student <span className="text-white">Registration</span>
        </h2>
        
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="group flex flex-col gap-2">
            <label htmlFor="name" className="text-sm font-semibold text-gray-400 group-focus-within:text-primary-accent transition-colors tracking-wide uppercase">First Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Alice"
              className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 focus:outline-none focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/30 transition-all hover:border-gray-500"
            />
          </div>

          <div className="group flex flex-col gap-2">
            <label htmlFor="surname" className="text-sm font-semibold text-gray-400 group-focus-within:text-primary-accent transition-colors tracking-wide uppercase">Last Name</label>
            <input
              type="text"
              id="surname"
              name="surname"
              value={formData.surname}
              onChange={handleChange}
              placeholder="Smith"
              className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 focus:outline-none focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/30 transition-all hover:border-gray-500"
            />
          </div>

          <div className="group flex flex-col gap-2">
            <label htmlFor="groupCode" className="text-sm font-semibold text-gray-400 group-focus-within:text-primary-accent transition-colors tracking-wide uppercase">Group Code</label>
            <input
              type="text"
              id="groupCode"
              name="groupCode"
              value={formData.groupCode}
              onChange={handleChange}
              placeholder="CS-101"
              className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 focus:outline-none focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/30 transition-all hover:border-gray-500"
            />
          </div>

          <div className="group flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-semibold text-gray-400 group-focus-within:text-primary-accent transition-colors tracking-wide uppercase">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="alice@university.edu"
              className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 focus:outline-none focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/30 transition-all hover:border-gray-500 hover:shadow-lg"
            />
          </div>
        </form>
      </div>

      {/* Preview Section */}
      <div className="flex-1 relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/20 to-purple-600/20 blur-2xl rounded-3xl transform group-hover:scale-105 transition-transform duration-700 ease-in-out"></div>
        <div className="bg-gray-900/80 backdrop-blur-xl p-8 rounded-3xl border border-white/10 flex flex-col relative h-full shadow-2xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-3 h-3 rounded-full bg-primary-accent shadow-[0_0_10px_rgba(225,29,72,0.8)] animate-pulse"></div>
            <h3 className="text-2xl font-bold text-gray-100 tracking-tight">Live Preview</h3>
          </div>
          
          <div className="space-y-4 flex-1">
            <div className="group/item flex flex-col sm:flex-row justify-between sm:items-center bg-black/40 hover:bg-black/60 transition-colors p-4 rounded-2xl border border-white/5">
              <span className="text-gray-500 text-sm font-semibold tracking-wider uppercase mb-1 sm:mb-0">Full Name</span>
              <span className="font-medium text-white break-all sm:text-right text-lg">
                {formData.name || formData.surname ? `${formData.name} ${formData.surname}`.trim() : <span className="text-gray-600 italic">Not set</span>}
              </span>
            </div>

            <div className="group/item flex flex-col sm:flex-row justify-between sm:items-center bg-black/40 hover:bg-black/60 transition-colors p-4 rounded-2xl border border-white/5">
              <span className="text-gray-500 text-sm font-semibold tracking-wider uppercase mb-1 sm:mb-0">Group</span>
              <span className="font-medium text-white break-all sm:text-right text-lg">
                {formData.groupCode || <span className="text-gray-600 italic">Not set</span>}
              </span>
            </div>

            <div className="group/item flex flex-col sm:flex-row justify-between sm:items-center bg-black/40 hover:bg-black/60 transition-colors p-4 rounded-2xl border border-white/5">
              <span className="text-gray-500 text-sm font-semibold tracking-wider uppercase mb-1 sm:mb-0">Email</span>
              <span className="font-medium text-white text-base break-words sm:text-right">
                {formData.email || <span className="text-gray-600 italic">Not set</span>}
              </span>
            </div>
          </div>
          
          <div className="mt-8 text-xs text-rose-300/80 font-mono bg-black/60 p-5 rounded-2xl border border-white/5 overflow-x-auto shadow-inner">
            <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
              <span className="text-gray-400 font-sans font-bold uppercase tracking-widest text-[10px]">State Object</span>
              <span className="bg-primary-accent/20 text-primary-accent px-2 py-0.5 rounded text-[10px]">React.useState</span>
            </div>
            <pre className="m-0 leading-relaxed text-[13px]">{JSON.stringify(formData, null, 2)}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserForm;

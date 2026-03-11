import React from 'react';

const Contact = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold font-inter mb-8">Contact Us</h1>
      <div className="bg-white p-8 rounded-md shadow-sm border border-gray-200">
        <p className="text-gray-600 mb-6">Have a question or need assistance? Our customer support team is here to help.</p>
        <form className="max-w-lg space-y-4">
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
             <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded focus:border-amazon-orange focus:ring-1 focus:ring-amazon-orange outline-none" />
          </div>
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
             <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded focus:border-amazon-orange focus:ring-1 focus:ring-amazon-orange outline-none" />
          </div>
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
             <textarea rows="5" className="w-full px-4 py-2 border border-gray-300 rounded focus:border-amazon-orange focus:ring-1 focus:ring-amazon-orange outline-none"></textarea>
          </div>
          <button type="button" className="bg-amazon-orange hover:bg-orange-500 text-gray-900 font-bold py-2 px-6 rounded transition-colors shadow-sm">
             Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;

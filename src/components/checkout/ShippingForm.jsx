import React from 'react';

const ShippingForm = ({ formData, onChange }) => {
  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold text-premium-dark mb-6 flex items-center gap-2 border-b pb-4">
        <span className="bg-premium-dark text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
        Shipping Information
      </h2>
      <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-700">First Name <span className="text-red-500">*</span></label>
          <input required type="text" name="firstName" value={formData.firstName} onChange={onChange} className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-electric-orange" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-700">Last Name <span className="text-red-500">*</span></label>
          <input required type="text" name="lastName" value={formData.lastName} onChange={onChange} className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-electric-orange" />
        </div>
        <div className="flex flex-col gap-1 md:col-span-2">
          <label className="text-sm font-semibold text-gray-700">Street Address <span className="text-red-500">*</span></label>
          <input required type="text" name="address" value={formData.address} onChange={onChange} className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-electric-orange" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-700">City <span className="text-red-500">*</span></label>
          <input required type="text" name="city" value={formData.city} onChange={onChange} className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-electric-orange" />
        </div>
        <div className="flex flex-wrap md:flex-nowrap gap-4">
          <div className="flex flex-col gap-1 flex-1">
            <label className="text-sm font-semibold text-gray-700">State <span className="text-red-500">*</span></label>
            <input required type="text" name="state" value={formData.state} onChange={onChange} className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-electric-orange" />
          </div>
          <div className="flex flex-col gap-1 flex-1">
            <label className="text-sm font-semibold text-gray-700">ZIP Code <span className="text-red-500">*</span></label>
            <input required type="text" name="zip" value={formData.zip} onChange={onChange} className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-electric-orange" />
          </div>
        </div>
      </form>
    </div>
  );
};

export default ShippingForm;

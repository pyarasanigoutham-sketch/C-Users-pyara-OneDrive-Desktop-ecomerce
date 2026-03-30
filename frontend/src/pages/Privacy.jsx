import React from 'react';
import { motion } from 'framer-motion';
import { Eye, ShieldCheck, Database } from 'lucide-react';

const Privacy = () => {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <h1 className="text-4xl font-bold text-premium-dark mb-4 font-poppins">Privacy Policy</h1>
          <p className="text-gray-500 leading-relaxed max-w-2xl mx-auto">
            Your privacy is critically important to us. At ElectroStore, we have a few fundamental principles regarding your data.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            { icon: <Eye />, title: "Transparency", desc: "We are clear about what data we collect and why." },
            { icon: <ShieldCheck />, title: "Security", desc: "Your data is encrypted and stored securely." },
            { icon: <Database />, title: "Control", desc: "You have full control over your personal data." },
          ].map((item, idx) => (
            <div key={idx} className="p-6 bg-white border border-gray-100 rounded-3xl shadow-sm text-center">
              <div className="inline-flex p-3 bg-gray-50 rounded-2xl text-premium-dark mb-4">{item.icon}</div>
              <h3 className="font-bold mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="prose prose-orange max-w-none text-gray-600 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-premium-dark mb-4">What Data We Collect</h2>
            <p>
              We collect information such as your name, email address, shipping address, and payment information only when 
              necessary to process your orders or improve your shopping experience.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-premium-dark mb-4">How We Use Your Information</h2>
            <p>
              Your data is used solely for order fulfillment, customer support, and, with your consent, personalized 
              marketing communications to keep you updated on the latest tech deals.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Privacy;

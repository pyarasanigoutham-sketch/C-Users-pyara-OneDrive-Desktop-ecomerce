import React from 'react';
import { motion } from 'framer-motion';
import { Shield, FileText, Lock } from 'lucide-react';

const Terms = () => {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-4xl font-bold text-premium-dark mb-4 font-poppins">Terms of Service</h1>
          <p className="text-gray-500 italic">Last updated: March 29, 2026</p>
        </motion.div>

        <div className="prose prose-orange max-w-none text-gray-600 space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-premium-dark mb-4 flex items-center gap-3">
              <FileText className="text-electric-orange" /> 1. Agreement to Terms
            </h2>
            <p className="leading-relaxed text-lg">
              By accessing our website, you agree to be bound by these Terms of Service and all applicable laws and regulations. 
              If you do not agree with any of these terms, you are prohibited from using or accessing this site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-premium-dark mb-4 flex items-center gap-3">
              <Shield className="text-blue-500" /> 2. Use License
            </h2>
            <p className="leading-relaxed">
              Permission is granted to temporarily download one copy of the materials on ElectroStore's website for personal, 
              non-commercial transitory viewing only.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-premium-dark mb-4 flex items-center gap-3">
              <Lock className="text-green-500" /> 3. Purchase Policy
            </h2>
            <p className="leading-relaxed">
              We reserve the right to refuse any order you place with us. We may, in our sole discretion, limit or cancel quantities 
              purchased per person, per household, or per order.
            </p>
          </section>

          <div className="p-8 bg-gray-50 rounded-3xl text-sm border border-gray-100">
            <p>
              These terms are subject to change without prior notice. We encourage users to check this page frequently for updates. 
              Continuous use of the site implies acceptance of the latest terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;

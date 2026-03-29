import React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, ChevronDown } from 'lucide-react';

const FAQ = () => {
  const faqs = [
    {
      question: "How long does shipping take?",
      answer: "Standard shipping typically takes 3-5 business days. Express shipping options are available for 1-2 day delivery."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day money-back guarantee on all products. Items must be in their original packaging and condition."
    },
    {
      question: "Do you offer international shipping?",
      answer: "Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary by location."
    },
    {
      question: "How can I track my order?",
      answer: "Once your order is shipped, you will receive an email with a tracking number and a link to track your package."
    },
    {
      question: "Is there a warranty on electronics?",
      answer: "All our electronic products come with at least a 1-year manufacturer warranty. Some items may have extended coverage."
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex p-3 rounded-2xl bg-orange-50 text-electric-orange mb-6">
            <HelpCircle size={32} />
          </div>
          <h1 className="text-4xl font-bold text-premium-dark mb-4 font-poppins">Frequently Asked Questions</h1>
          <p className="text-gray-600">Find answers to the most common questions about our services and products.</p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-premium-dark group-hover:text-electric-orange transition-colors">
                  {faq.question}
                </h3>
                <ChevronDown className="text-gray-400 group-hover:text-electric-orange transition-colors" />
              </div>
              <p className="text-gray-600 leading-relaxed">
                {faq.answer}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;

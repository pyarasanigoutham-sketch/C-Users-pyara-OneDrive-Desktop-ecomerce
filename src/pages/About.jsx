import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Users, Zap, Award, CheckCircle, Smartphone, Globe, ShieldCheck } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Active Users', value: '50K+', icon: <Users className="w-6 h-6" /> },
    { label: 'Products Sold', value: '1M+', icon: <ShoppingBag className="w-6 h-6" /> },
    { label: 'Countries', value: '25+', icon: <Globe className="w-6 h-6" /> },
    { label: 'Awards Won', icon: <Award className="w-6 h-6" />, value: '12' },
  ];

  const features = [
    {
      title: "Swift Delivery",
      description: "Get your products delivered to your doorstep in lightning-fast time with our optimized logistics network.",
      icon: <Zap className="w-8 h-8 text-electric-orange" />
    },
    {
      title: "Premium Quality",
      description: "We source only the finest electronics and gadgets from authorized brands to ensure top-notch quality.",
      icon: <CheckCircle className="w-8 h-8 text-green-500" />
    },
    {
      title: "Secure Payments",
      description: "Your security is our priority. We use industry-standard encryption to protect your financial data.",
      icon: <ShieldCheck className="w-8 h-8 text-blue-500" />
    },
    {
      title: "Mobile Ready",
      description: "Shop on the go with our fully responsive mobile experience, designed for seamless navigation.",
      icon: <Smartphone className="w-8 h-8 text-purple-500" />
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 bg-linear-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-premium-dark mb-6 font-poppins">
              Redefining <span className="text-electric-orange">Digital</span> Shopping
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-inter leading-relaxed">
              ElectroStore was born out of a simple idea: To make high-end technology accessible to everyone, 
              wrapped in an experience that feels as premium as the products we sell.
            </p>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 text-center group"
              >
                <div className="inline-flex p-4 rounded-2xl bg-gray-50 text-premium-dark group-hover:bg-premium-dark group-hover:text-white transition-colors duration-300 mb-4">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-bold text-premium-dark mb-1 font-poppins">{stat.value}</h3>
                <p className="text-gray-500 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-premium-dark text-white overflow-hidden rounded-[4rem] mx-4 md:mx-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8 font-poppins">Our Story Started with a Single Component</h2>
              <p className="text-lg text-gray-400 mb-6 leading-relaxed">
                Back in 2022, we noticed a gap in the market. Shopping for high-end electronics was either too complicated or felt cold and transactional. 
                We wanted to build something different—a place where the user experience is as sophisticated as the latest smartphone.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed">
                Today, ElectroStore is a leading destination for tech enthusiasts who value both performance and aesthetics. 
                We don't just sell gadgets; we curate the tools for your digital lifestyle.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-linear-to-tr from-electric-orange to-orange-400 rounded-3xl overflow-hidden shadow-2xl rotate-3 transform hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1000" 
                  alt="Tech Lifestyle" 
                  className="w-full h-full object-cover mix-blend-overlay opacity-80"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl text-premium-dark hidden md:block">
                <p className="font-bold text-lg">"Quality is not an act, it is a habit."</p>
                <p className="text-sm text-gray-500">— Aristotle</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
          <h2 className="text-4xl font-bold text-premium-dark mb-4 font-poppins">Why Choose ElectroStore?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">We've built our reputation on three pillars: Design, Performance, and Trust.</p>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 bg-gray-50 rounded-3xl border border-transparent hover:bg-white hover:border-gray-100 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-premium-dark mb-4 group-hover:text-electric-orange transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 mb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-orange-50 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-premium-dark mb-8 font-poppins">Ready to Upgrade Your Life?</h2>
              <button className="px-10 py-4 bg-electric-orange text-white font-bold rounded-2xl hover:bg-orange-600 transition-all duration-300 shadow-lg shadow-orange-200 hover:-translate-y-1">
                Explore Collection
              </button>
            </motion.div>
            <div className="absolute top-0 left-0 w-32 h-32 bg-orange-100 rounded-full blur-2xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-orange-200 rounded-full blur-2xl opacity-50 translate-x-1/2 translate-y-1/2"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

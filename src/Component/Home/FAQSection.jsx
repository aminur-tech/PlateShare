import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

const FAQ_DATA = [
  {
    question: "How can I donate food?",
    answer: "You can donate food by signing up and adding food items in the 'Add Food' section of your dashboard.",
  },
  {
    question: "Who can request food?",
    answer: "Anyone who registers on our platform can request available food items based on geographic availability.",
  },
  {
    question: "How is food picked up?",
    answer: "Donators specify pickup windows and locations. Requesters will receive detailed instructions upon approval of their request.",
  },
  {
    question: "Is there a cost for requesting food?",
    answer: "No, our platform is built on community sharing; all donations and requests are entirely free of charge.",
  },
];

const FAQItem = ({ faq, isOpen, toggle }) => {
  return (
    <div className={`mb-4 transition-all duration-300 rounded-2xl border ${
      isOpen 
      ? "bg-gradient-to-r from-purple-50/50 to-pink-50/50 dark:from-purple-900/10 dark:to-pink-900/10 border-purple-200 dark:border-purple-800 shadow-sm" 
      : "bg-base-100 border-base-200 hover:border-purple-300 dark:hover:border-purple-700"
    }`}>
      <button
        onClick={toggle}
        className="w-full px-6 py-5 flex justify-between items-center text-left focus:outline-none"
        aria-expanded={isOpen}
      >
        <span className={`text-lg font-bold transition-colors duration-200 ${
          isOpen ? "text-purple-700 dark:text-purple-400" : "text-base-content"
        }`}>
          {faq.question}
        </span>
        <div className={`p-1 rounded-full transition-all duration-300 ${
          isOpen ? "bg-purple-600 text-white rotate-180" : "bg-base-200 text-base-content/50"
        }`}>
          <ChevronDown className="w-5 h-5" />
        </div>
      </button>
      
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-6 text-base-content/70 leading-relaxed font-medium">
          {faq.answer}
        </div>
      </div>
    </div>
  );
};

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(0); // Set first item open by default for professional look

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="max-w-4xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        {/* Modern Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-bold uppercase tracking-widest mb-4">
          <HelpCircle size={14} />
          Support Center
        </div>
        
        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-base-content mb-4">
          Got <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">Questions?</span>
        </h2>
        <p className="text-lg text-base-content/60 font-medium">
          Everything you need to know about our food sharing initiative.
        </p>
      </div>

      <div className="space-y-4">
        {FAQ_DATA.map((faq, index) => (
          <FAQItem
            key={index}
            faq={faq}
            isOpen={activeIndex === index}
            toggle={() => handleToggle(index)}
          />
        ))}
      </div>
      
      {/* Subtle bottom note */}
      <div className="mt-12 text-center">
        <p className="text-base-content/50 text-sm">
          Still have questions? <span className="text-purple-600 font-bold cursor-pointer hover:underline"><Link to="/contact">Contact our support team</Link></span>
        </p>
      </div>
    </section>
  );
};

export default FAQSection;
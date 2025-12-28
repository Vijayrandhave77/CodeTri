import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqsData = [
  {
    category: "Online Marketing Questions",
    icon: "📢",
    questions: [
      {
        question: "What is the best way to increase website traffic?",
        answer:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      },
      {
        question: "How can online marketing improve lead generation?",
        answer: "Answer for lead generation question.",
      },
      {
        question: "What are the benefits of pay-per-click (PPC) advertising?",
        answer: "Answer for PPC advertising question.",
      },
      {
        question: "How do you measure the success of an online marketing campaign?",
        answer: "Answer for success measurement.",
      },
    ],
  },
  {
    category: "Mobile App Development Questions",
    icon: "📱",
    questions: [
      {
        question: "What is the typical timeline for developing a mobile app?",
        answer: "Answer about typical timeline.",
      },
      {
        question: "Do you develop apps for both iOS and Android?",
        answer: "Answer about iOS & Android development.",
      },
      {
        question: "What is your approach to UI/UX design for apps?",
        answer: "Answer about UI/UX approach.",
      },
    ],
  },
  {
    category: "Ecommerce Questions",
    icon: "🛒",
    questions: [
      {
        question: "What platform do you recommend for ecommerce websites?",
        answer: "Answer about recommended platform.",
      },
      {
        question: "How do you optimize ecommerce sites for SEO?",
        answer: "Answer about SEO optimization.",
      },
      {
        question: "What payment gateways do you integrate?",
        answer: "Answer about payment gateways.",
      },
    ],
  },
];

const FaqPage = () => {
  const [openIndex, setOpenIndex] = useState({});

  const toggleQuestion = (catIndex, quesIndex) => {
    setOpenIndex((prev) => ({
      ...prev,
      [`${catIndex}-${quesIndex}`]: !prev[`${catIndex}-${quesIndex}`],
    }));
  };

  return (
    <div className="bg-blue-50 min-h-screen py-12 px-4 sm:px-6 lg:px-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">
          Frequently Asked Questions
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Have questions? Here are answers to common questions categorized by topic.
        </p>

        {faqsData.map((category, catIndex) => (
          <div
            key={catIndex}
            className="mb-8 bg-white shadow rounded-lg p-4"
          >
            <div className="flex items-center mb-4 text-lg font-semibold text-gray-900">
              <span className="mr-2">{category.icon}</span> {category.category}
            </div>
            {category.questions.map((q, quesIndex) => (
              <div
                key={quesIndex}
                className="border-t border-gray-200 last:border-b"
              >
                <button
                  className="w-full text-left py-4 flex justify-between items-center focus:outline-none"
                  onClick={() => toggleQuestion(catIndex, quesIndex)}
                >
                  <span className="text-gray-800">{q.question}</span>
                  <span className="text-blue-500">
                    {openIndex[`${catIndex}-${quesIndex}`] ? (
                      <FaMinus />
                    ) : (
                      <FaPlus />
                    )}
                  </span>
                </button>
                {openIndex[`${catIndex}-${quesIndex}`] && (
                  <p className="text-gray-600 pb-4">{q.answer}</p>
                )}
              </div>
            ))}
          </div>
        ))}

        <div className="text-center mt-12">
          <p className="text-gray-700 mb-4">
            Can’t find the answer?{" "}
            <span className="text-blue-600 font-semibold cursor-pointer">
              Contact us for more info.
            </span>
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default FaqPage;

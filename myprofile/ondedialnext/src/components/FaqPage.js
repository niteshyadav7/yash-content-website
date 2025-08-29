import React, { useState } from "react";
import styles from "../style/faq.module.scss";

const FaqPage = [
  {
    category: "General",
    questions: [
      {
        question: "What services do you offer?",
        answer:
          "We provide web development, app development, and digital marketing services to help businesses grow.",
      },
      {
        question: "Where are you located?",
        answer:
          "Our headquarters are in New Delhi, India, but we serve clients globally.",
      },
      {
        question: "Do you offer custom solutions for businesses?",
        answer:
          "Yes, we provide tailored solutions to meet the specific needs of businesses across industries.",
      },
      {
        question: "How can I get a project estimate?",
        answer:
          "You can request a free consultation through our 'Contact Us' page to get a customized project estimate.",
      },
    ],
  },
  {
    category: "Billing & Payments",
    questions: [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept credit cards, PayPal, and bank transfers for all our services.",
      },
      {
        question: "Can I get an invoice for my purchase?",
        answer:
          "Yes, invoices are generated automatically and sent to your registered email address after the payment is processed.",
      },
      {
        question: "Do you offer refunds?",
        answer:
          "Yes, we offer a 30-day money-back guarantee for new subscriptions. Contact our support team for more details.",
      },
      {
        question: "Is there a trial period for your services?",
        answer:
          "Yes, we offer a 14-day free trial on selected services to help you explore our platform before committing.",
      },
    ],
  },
  // ... Keep the rest of the sections as-is
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredData = faqData.flatMap((section) =>
    section.questions
      .filter((item) =>
        item.question.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .map((item) => ({ ...item, category: section.category }))
  );

  return (
    <div className={styles.faqContainer}>
      <h2 className={styles.faqTitle}>How Can We Help You?</h2>

      <div className={styles.searchBox}>
        <input
          type="text"
          placeholder="Search for answers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {searchTerm ? (
        <div className={styles.faqList}>
          {filteredData.length > 0 ? (
            filteredData.map((item, index) => (
              <div
                key={index}
                className={`${styles.faqItem} ${
                  openIndex === index ? styles.open : ""
                }`}
              >
                <div
                  className={styles.faqQuestion}
                  onClick={() => toggleFAQ(index)}
                >
                  {item.question}
                  <span className={styles.icon}>
                    {openIndex === index ? "−" : "+"}
                  </span>
                </div>
                <div
                  className={`${styles.faqAnswer} ${
                    openIndex === index ? styles.show : ""
                  }`}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            ))
          ) : (
            <p className={styles.noResult}>No results found!</p>
          )}
        </div>
      ) : (
        faqData.map((section, sectionIndex) => (
          <div key={sectionIndex} className={styles.faqSection}>
            <h3 className={styles.categoryTitle}>{section.category}</h3>
            {section.questions.map((item, index) => {
              const globalIndex = sectionIndex * 10 + index;
              return (
                <div
                  key={globalIndex}
                  className={`${styles.faqItem} ${
                    openIndex === globalIndex ? styles.open : ""
                  }`}
                >
                  <div
                    className={styles.faqQuestion}
                    onClick={() => toggleFAQ(globalIndex)}
                  >
                    {item.question}
                    <span className={styles.icon}>
                      {openIndex === globalIndex ? "−" : "+"}
                    </span>
                  </div>
                  <div
                    className={`${styles.faqAnswer} ${
                      openIndex === globalIndex ? styles.show : ""
                    }`}
                  >
                    <p>{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ))
      )}
    </div>
  );
};

export default FaqPage;

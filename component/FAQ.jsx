import React, { useState } from 'react';

export function FAQ() {
  const [openItems, setOpenItems] = useState([0]); // เปิดรายการแรกไว้

  const toggleItem = (index) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqData = [
    {
      question: "Q: What makes XYZ Company's products so unique?",
      answer: "A: At XYZ Company, we pride ourselves on innovation and cutting-edge technology. Our products are crafted with a perfect blend of creativity and functionality, setting them apart from the competition. We constantly strive to push the boundaries of what's possible to deliver a truly exceptional user experience."
    },
    {
      question: "Q: How does XYZ Company contribute to sustainability and environmental conservation?",
      answer: "A: XYZ Company is committed to environmental responsibility. We implement eco-friendly practices throughout our production process, from sourcing materials to manufacturing. Our dedication to sustainability extends beyond our products, as we actively engage in initiatives to reduce our carbon footprint and promote a greener future."
    },
    {
      question: "Q: What kind of support can customers expect from XYZ Company's customer service team?",
      answer: "A: At XYZ Company, customer satisfaction is our top priority. Our dedicated support team is available 24/7 to address any inquiries or concerns you may have. Whether you need assistance with product usage, troubleshooting, or general information, our knowledgeable and friendly customer service representatives are always ready to provide prompt and effective support."
    },
    {
      question: "Q: How does XYZ Company stay ahead of industry trends?",
      answer: "A: XYZ Company stays at the forefront of industry trends through continuous research and development. We invest heavily in staying ahead of the curve, monitoring market dynamics, and actively seeking feedback from our customers. By embracing innovation and staying agile, we ensure that our products and services evolve to meet the ever-changing needs of our dynamic customer base."
    },
    {
      question: "Q: Can you tell us about XYZ Company's commitment to community involvement?",
      answer: "A: XYZ Company is deeply committed to giving back to the communities we serve. We actively engage in philanthropic initiatives, supporting local charities and community projects. Additionally, we encourage our employees to participate in volunteer programs, fostering a culture of social responsibility. By being actively involved in the community, we aim to make a positive impact beyond the products and services we offer."
    }
  ];

  return (
    <section style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ 
        textAlign: 'center', 
        marginBottom: '2rem', 
        color: '#2D3748',
        fontSize: '2rem'
      }}>
        FAQ (คำถามที่พบบ่อย)
      </h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {faqData.map((item, index) => (
          <div key={index} style={{ 
            border: '1px solid #E2E8F0', 
            borderRadius: '8px',
            overflow: 'hidden'
          }}>
            <button
              onClick={() => toggleItem(index)}
              style={{
                width: '100%',
                padding: '1rem',
                background: '#F7FAFC',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: '600',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span>{item.question}</span>
              <span style={{ 
                transform: openItems.includes(index) ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease'
              }}>
                ▼
              </span>
            </button>
            
            {openItems.includes(index) && (
              <div style={{ 
                padding: '1rem',
                backgroundColor: 'white',
                borderTop: '1px solid #E2E8F0'
              }}>
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
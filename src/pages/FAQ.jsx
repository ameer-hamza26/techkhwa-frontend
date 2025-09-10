import React, { useState } from 'react'

const FAQ = () => {
  const [openItems, setOpenItems] = useState({})

  const toggleItem = (index) => {
    setOpenItems({
      ...openItems,
      [index]: !openItems[index]
    })
  }

  const faqData = [
    {
      category: "General",
      questions: [
        {
          question: "What is Techkhwa?",
          answer: "Techkhwa is an innovative educational platform dedicated to bridging the gap between academia and research. We provide comprehensive programs that equip students with practical research skills, cutting-edge methodologies, and real-world experience to excel in their academic and professional careers."
        },
        {
          question: "How is Techkhwa different from traditional universities?",
          answer: "Unlike traditional universities that focus primarily on theoretical knowledge, Techkhwa emphasizes the practical application of research skills. We bridge the gap between academic theory and real-world research practice, providing hands-on experience, industry connections, and mentorship from experienced researchers."
        },
        {
          question: "Where is Techkhwa located?",
          answer: "Techkhwa is headquartered at 123 Education Street, Research City, RC 12345. We also offer online programs and have partnerships with institutions worldwide to provide flexible learning options for students globally."
        }
      ]
    },
    {
      category: "Programs & Courses",
      questions: [
        {
          question: "What programs do you offer?",
          answer: "We offer a comprehensive range of programs including Research Methodology, Data Science & Analytics, Academic Writing, Machine Learning for Research, Research Ethics & Compliance, Grant Writing & Funding, and many more. Our programs are categorized into Foundation, Advanced, Specialized, and Professional Development tracks."
        },
        {
          question: "How long are the programs?",
          answer: "Program duration varies depending on the course. Foundation programs typically range from 4-10 weeks, intermediate programs from 8-14 weeks, and advanced programs from 12-16 weeks. We also offer intensive workshops and ongoing professional development courses."
        },
        {
          question: "Are the programs online or in-person?",
          answer: "We offer both online and hybrid learning options. Most programs are available online with live sessions, interactive workshops, and hands-on projects. Some programs also offer in-person components for enhanced learning experiences."
        },
        {
          question: "Do I need prior research experience?",
          answer: "No prior research experience is required for our foundation programs. We welcome students from all backgrounds. However, some advanced programs may have prerequisites, which are clearly outlined in the program descriptions."
        }
      ]
    },
    {
      category: "Admissions & Enrollment",
      questions: [
        {
          question: "How do I apply for a program?",
          answer: "You can apply directly through our website by filling out the application form. The process includes submitting your academic background, personal statement, and any relevant work experience. Our admissions team will review your application and contact you within 3-5 business days."
        },
        {
          question: "What are the admission requirements?",
          answer: "Admission requirements vary by program. Generally, we require a bachelor's degree or equivalent experience, English proficiency, and a strong motivation to pursue research. Some advanced programs may require specific academic backgrounds or work experience."
        },
        {
          question: "When do programs start?",
          answer: "We offer multiple start dates throughout the year. Most programs begin in January, May, and September, with some programs offering monthly start dates. Check the specific program page for exact start dates and application deadlines."
        },
        {
          question: "Can I transfer credits from other institutions?",
          answer: "Yes, we accept transfer credits from accredited institutions. Each case is evaluated individually based on the relevance of the coursework to your chosen program. Contact our admissions team for a credit evaluation."
        }
      ]
    },
    {
      category: "Financial Information",
      questions: [
        {
          question: "What are the program fees?",
          answer: "Program fees vary depending on the course and duration. Foundation programs start from $500, intermediate programs from $800, and advanced programs from $1,200. We offer various payment plans and financial aid options to make our programs accessible."
        },
        {
          question: "Do you offer financial aid or scholarships?",
          answer: "Yes, we offer several financial aid options including merit-based scholarships, need-based assistance, payment plans, and employer sponsorship programs. We also have partnerships with organizations that provide funding for research education."
        },
        {
          question: "What payment methods do you accept?",
          answer: "We accept all major credit cards, bank transfers, and PayPal. We also offer flexible payment plans that allow you to pay in installments over the duration of your program."
        },
        {
          question: "Is there a refund policy?",
          answer: "Yes, we offer a 30-day money-back guarantee for most programs. If you're not satisfied with your program within the first 30 days, you can request a full refund. Specific terms and conditions apply."
        }
      ]
    },
    {
      category: "Support & Resources",
      questions: [
        {
          question: "What support do you provide to students?",
          answer: "We provide comprehensive support including academic mentoring, career counseling, technical support, peer networking opportunities, and access to our extensive resource library. Our support team is available throughout your program and beyond graduation."
        },
        {
          question: "Do you provide career placement assistance?",
          answer: "Yes, we offer career placement assistance including resume building, interview preparation, job search strategies, and networking opportunities. We also maintain partnerships with research institutions and companies for internship and job placement opportunities."
        },
        {
          question: "What resources are available to students?",
          answer: "Students have access to our comprehensive resource library including research databases, academic journals, software licenses, online tools, and exclusive webinars. We also provide access to our alumni network for ongoing support and networking."
        },
        {
          question: "How do I access technical support?",
          answer: "Technical support is available through multiple channels including email, live chat, phone, and our online help center. Our support team is available Monday through Friday, 9 AM to 6 PM EST, with extended hours during peak periods."
        }
      ]
    },
    {
      category: "Certification & Credentials",
      questions: [
        {
          question: "Do you provide certificates upon completion?",
          answer: "Yes, upon successful completion of any program, you'll receive a certificate from Techkhwa. Our certificates are recognized by industry professionals and can enhance your professional credibility and career prospects."
        },
        {
          question: "Are your certificates accredited?",
          answer: "Our certificates are industry-recognized and valued by employers and academic institutions. While we're not a traditional accredited university, our programs are designed to meet professional standards and are continuously updated based on industry feedback."
        },
        {
          question: "Can I use these certificates for further education?",
          answer: "Many of our certificates can be used to demonstrate competency in specific research areas and may be recognized by other educational institutions. However, acceptance policies vary by institution, so we recommend checking with your target institution directly."
        }
      ]
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section id="faq" className="bg-yellow-50 py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="heading-1">
              Frequently Asked <span className="text-yellow-900">Questions</span>
            </h1>
            <p className="text-body text-lg">
              Find answers to the most common questions about Techkhwa, our programs, admissions process, 
              and more. Can't find what you're looking for? Contact us directly and we'll be happy to help.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {faqData.map((category, categoryIndex) => (
              <div key={categoryIndex} className="mb-16">
                <h2 className="heading-2 mb-8 text-center">{category.category}</h2>
                <div className="space-y-4">
                  {category.questions.map((item, itemIndex) => {
                    const globalIndex = `${categoryIndex}-${itemIndex}`
                    const isOpen = openItems[globalIndex]
                    
                    return (
                      <div key={itemIndex} className="card">
                        <button
                          onClick={() => toggleItem(globalIndex)}
                          className="w-full text-left flex items-center justify-between p-6 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg"
                        >
                          <h3 className="heading-4 pr-4">{item.question}</h3>
                          <svg
                            className={`w-6 h-6 text-blue-600 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-6">
                            <div className="border-t border-gray-200 pt-4">
                              <p className="text-body">{item.answer}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="card-elevated">
              <h2 className="heading-2 mb-6">Still Have Questions?</h2>
              <p className="text-body mb-8">
                Can't find the answer you're looking for? Our team is here to help. 
                Reach out to us and we'll get back to you as soon as possible.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Email Us</h3>
                  <p className="text-small text-gray-600">info@techkhwa.com</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
                  <p className="text-small text-gray-600">+1 (555) 123-4567</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Live Chat</h3>
                  <p className="text-small text-gray-600">Available 9AM-6PM EST</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-primary">Contact Us</button>
                <button className="btn-secondary">Schedule Consultation</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-2">Additional Resources</h2>
            <p className="text-body max-w-3xl mx-auto">
              Explore these additional resources to learn more about Techkhwa and our programs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="heading-4 mb-3">Program Catalog</h3>
              <p className="text-body mb-4">
                Download our comprehensive program catalog to explore all available courses and specializations.
              </p>
              <button className="btn-secondary">Download PDF</button>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="heading-4 mb-3">Student Stories</h3>
              <p className="text-body mb-4">
                Read success stories from our alumni and learn how Techkhwa has transformed their careers.
              </p>
              <button className="btn-secondary">Read Stories</button>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="heading-4 mb-3">Webinars</h3>
              <p className="text-body mb-4">
                Join our free webinars to learn about research trends, career opportunities, and program insights.
              </p>
              <button className="btn-secondary">View Schedule</button>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="heading-4 mb-3">Blog</h3>
              <p className="text-body mb-4">
                Stay updated with the latest research trends, tips, and insights from our expert faculty.
              </p>
              <button className="btn-secondary">Read Blog</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-yellow-900 text-white">
        <div className="container text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="heading-2 text-white">Ready to Get Started?</h2>
            <p className="text-xl text-yellow-100">
              Have more questions or ready to begin your research education journey? 
              Contact us today and let's start building your future in research and academia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-yellow-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Apply Now
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-yellow-900 transition-colors">
                Contact Admissions
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FAQ

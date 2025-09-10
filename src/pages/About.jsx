import React from 'react'

const About = () => {
  return (
    <div>
      {/* Hero Section */}
      <section id="about" className="bg-gray-50 py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="heading-1">
              About <span className="text-blue-900">Techkhwa</span>
            </h1>
            <p className="text-body text-lg">
              Founded with a vision to revolutionize research education, Techkhwa has been at the forefront 
              of bridging the gap between academic theory and practical research application since our inception.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="heading-2">Our Story</h2>
              <div className="space-y-4">
                <p className="text-body">
                  Techkhwa was born from a simple yet powerful observation: there was a significant gap between 
                  what students learned in traditional academic settings and what they needed to succeed in 
                  real-world research environments.
                </p>
                <p className="text-body">
                  Our founders, a group of experienced researchers and academics, recognized that students 
                  often struggled to apply theoretical knowledge to practical research challenges. This 
                  realization led to the creation of Techkhwa - a platform designed to bridge this critical gap.
                </p>
                <p className="text-body">
                  Today, we continue to evolve and adapt our programs to meet the ever-changing demands of 
                  modern research, ensuring our students are always equipped with the most relevant and 
                  cutting-edge skills.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-blue-700 rounded-2xl p-8 text-white">
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold">Our Impact</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-200">500+</div>
                      <div className="text-blue-100 text-sm">Students Graduated</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-200">50+</div>
                      <div className="text-blue-100 text-sm">Research Projects</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-200">25+</div>
                      <div className="text-blue-100 text-sm">Partner Institutions</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-200">95%</div>
                      <div className="text-blue-100 text-sm">Success Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-2">Meet Our Leadership Team</h2>
            <p className="text-body max-w-3xl mx-auto">
              Our team consists of experienced researchers, academics, and industry professionals 
              who are passionate about advancing research education and bridging the gap between academia and practice.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">DR</span>
              </div>
              <h3 className="heading-4">Dr. Rebecca Thompson</h3>
              <p className="text-small text-blue-600 mb-3">Founder & CEO</p>
              <p className="text-body">
                Former MIT professor with 15+ years of research experience. 
                PhD in Computer Science, published 50+ research papers.
              </p>
            </div>
            <div className="card text-center">
              <div className="w-24 h-24 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">AM</span>
              </div>
              <h3 className="heading-4">Dr. Ahmed Mahmoud</h3>
              <p className="text-small text-green-600 mb-3">Chief Academic Officer</p>
              <p className="text-body">
                Research methodology expert with 12+ years in academia. 
                Former Stanford researcher, specializes in data science education.
              </p>
            </div>
            <div className="card text-center">
              <div className="w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">SC</span>
              </div>
              <h3 className="heading-4">Dr. Sarah Chen</h3>
              <p className="text-small text-purple-600 mb-3">Director of Research</p>
              <p className="text-body">
                Academic writing specialist with 10+ years of experience. 
                Former editor at Nature, expert in research publication.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-2">Our Core Values</h2>
            <p className="text-body max-w-3xl mx-auto">
              These values guide everything we do at Techkhwa and shape our commitment 
              to excellence in research education.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="heading-4">Excellence</h3>
              <p className="text-body">
                We maintain the highest standards in all our programs and continuously strive for improvement.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="heading-4">Innovation</h3>
              <p className="text-body">
                We embrace new technologies and methodologies to stay at the forefront of research education.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="heading-4">Collaboration</h3>
              <p className="text-body">
                We believe in the power of teamwork and foster collaborative learning environments.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="heading-4">Integrity</h3>
              <p className="text-body">
                We conduct all our activities with honesty, transparency, and ethical standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Vision */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="card-elevated">
              <div className="bg-blue-600 w-full h-2 rounded-t-xl -m-6 mb-6"></div>
              <h3 className="heading-3 mb-4">Our Mission</h3>
              <p className="text-body mb-4">
                To revolutionize research education by providing comprehensive, practical training that bridges 
                the gap between academic theory and real-world research applications, empowering students to 
                become innovative researchers and thought leaders.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-body">Provide cutting-edge research education</span>
                </li>
                <li className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-body">Foster practical research skills</span>
                </li>
                <li className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-body">Build industry connections</span>
                </li>
              </ul>
            </div>
            <div className="card-elevated">
              <div className="bg-green-600 w-full h-2 rounded-t-xl -m-6 mb-6"></div>
              <h3 className="heading-3 mb-4">Our Vision</h3>
              <p className="text-body mb-4">
                To become the leading global platform for research education, recognized for our innovative 
                approach to bridging academia and practice, and for producing the next generation of 
                world-class researchers and innovators.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-body">Global research education leader</span>
                </li>
                <li className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-body">Innovative educational approaches</span>
                </li>
                <li className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-body">World-class researcher development</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-blue-900 text-white">
        <div className="container text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="heading-2 text-white">Join Our Mission</h2>
            <p className="text-xl text-blue-100">
              Be part of the revolution in research education. Whether you're a student looking to enhance 
              your research skills or an institution seeking to partner with us, we'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Partner With Us
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About

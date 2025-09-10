import React from 'react'

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section id="home" className="bg-blue-50 py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="heading-1 text-gray-900">
                  Bridging the Gap Between
                  <span className="text-blue-900"> Academia and Research</span>
                </h1>
                <p className="text-body text-lg">
                  At Techkhwa, we empower the next generation of researchers and academics with cutting-edge education, 
                  practical research experience, and innovative methodologies that bridge the traditional gap between 
                  academic theory and real-world research applications.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary">Start Your Journey</button>
                <button className="btn-secondary">Explore Programs</button>
              </div>
              <div className="flex items-center space-x-8 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-900">500+</div>
                  <div className="text-gray-600">Students</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-900">50+</div>
                  <div className="text-gray-600">Research Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-900">95%</div>
                  <div className="text-gray-600">Success Rate</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-blue-700 rounded-2xl p-8 text-white">
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold">Why Choose Techkhwa?</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center mt-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold">Expert Faculty</h4>
                        <p className="text-blue-100 text-sm">Learn from industry-leading researchers and academics</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center mt-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold">Practical Research</h4>
                        <p className="text-blue-100 text-sm">Hands-on experience with real research projects</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center mt-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold">Industry Connections</h4>
                        <p className="text-blue-100 text-sm">Network with professionals and research institutions</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-2">Our Mission</h2>
            <p className="text-body max-w-3xl mx-auto">
              To revolutionize the way students approach research and academia by providing comprehensive, 
              practical education that bridges the gap between theoretical knowledge and real-world application.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="heading-4">Academic Excellence</h3>
              <p className="text-body">
                Rigorous academic programs designed to develop critical thinking and research skills 
                essential for success in higher education and research careers.
              </p>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="heading-4">Research Innovation</h3>
              <p className="text-body">
                Cutting-edge research methodologies and tools that prepare students for the challenges 
                of modern research and innovation in their chosen fields.
              </p>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="heading-4">Community Building</h3>
              <p className="text-body">
                Fostering a collaborative environment where students, researchers, and academics 
                can connect, share knowledge, and build lasting professional relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-2">Featured Programs</h2>
            <p className="text-body max-w-3xl mx-auto">
              Discover our comprehensive range of programs designed to equip you with the skills 
              and knowledge needed to excel in research and academia.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card-elevated">
              <div className="bg-blue-600 w-full h-2 rounded-t-xl -m-6 mb-6"></div>
              <h3 className="heading-4 mb-3">Research Methodology</h3>
              <p className="text-body mb-4">
                Master the fundamentals of research design, data collection, and analysis techniques 
                essential for conducting high-quality academic research.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-small text-gray-500">12 weeks</span>
                <button className="btn-accent">Learn More</button>
              </div>
            </div>
            <div className="card-elevated">
              <div className="bg-green-600 w-full h-2 rounded-t-xl -m-6 mb-6"></div>
              <h3 className="heading-4 mb-3">Data Science & Analytics</h3>
              <p className="text-body mb-4">
                Learn advanced data analysis techniques, statistical modeling, and visualization 
                tools used in modern research and academic studies.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-small text-gray-500">16 weeks</span>
                <button className="btn-accent">Learn More</button>
              </div>
            </div>
            <div className="card-elevated">
              <div className="bg-purple-600 w-full h-2 rounded-t-xl -m-6 mb-6"></div>
              <h3 className="heading-4 mb-3">Academic Writing</h3>
              <p className="text-body mb-4">
                Develop professional writing skills for research papers, grant proposals, 
                and academic publications that meet international standards.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-small text-gray-500">8 weeks</span>
                <button className="btn-accent">Learn More</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-2">What Our Students Say</h2>
            <p className="text-body max-w-3xl mx-auto">
              Hear from our successful graduates who have transformed their research careers 
              through our comprehensive programs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  AS
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">Dr. Sarah Ahmed</h4>
                  <p className="text-small text-gray-500">Research Fellow, MIT</p>
                </div>
              </div>
              <p className="text-body">
                "Techkhwa's research methodology program completely transformed my approach to academic research. 
                The practical, hands-on experience was invaluable for my career advancement."
              </p>
            </div>
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                  MJ
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">Dr. Michael Johnson</h4>
                  <p className="text-small text-gray-500">Data Scientist, Google</p>
                </div>
              </div>
              <p className="text-body">
                "The data science program at Techkhwa provided me with the cutting-edge skills needed 
                to transition from academia to industry. Highly recommended!"
              </p>
            </div>
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  EL
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">Dr. Emily Liu</h4>
                  <p className="text-small text-gray-500">Professor, Stanford University</p>
                </div>
              </div>
              <p className="text-body">
                "Techkhwa's academic writing course helped me publish my first research paper in a top-tier journal. 
                The mentorship and guidance were exceptional."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-blue-900 text-white">
        <div className="container text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="heading-2 text-white">Ready to Bridge the Gap?</h2>
            <p className="text-xl text-blue-100">
              Join hundreds of students who have transformed their research careers through our comprehensive programs. 
              Start your journey today and become part of the next generation of innovative researchers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Apply Now
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

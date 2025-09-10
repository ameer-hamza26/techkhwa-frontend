import React from 'react'

const Programs = () => {
  return (
    <div>
      {/* Hero Section */}
      <section id="programs" className="bg-green-50 py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="heading-1">
              Programs & <span className="text-green-900">Courses</span>
            </h1>
            <p className="text-body text-lg">
              Discover our comprehensive range of programs designed to equip you with the skills and knowledge 
              needed to excel in research and academia. From foundational courses to advanced specializations, 
              we have something for every stage of your research journey.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-2">Featured Programs</h2>
            <p className="text-body max-w-3xl mx-auto">
              Our most popular programs that have helped hundreds of students advance their research careers 
              and bridge the gap between academia and practice.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Research Methodology */}
            <div className="card-elevated">
              <div className="bg-blue-600 w-full h-2 rounded-t-xl -m-6 mb-6"></div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="heading-4">Research Methodology</h3>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Popular</span>
                </div>
                <p className="text-body">
                  Master the fundamentals of research design, data collection, and analysis techniques 
                  essential for conducting high-quality academic research.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-small">12 weeks</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                    </svg>
                    <span className="text-small">150+ students</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-small">Certificate included</span>
                  </div>
                </div>
                <div className="pt-4">
                  <button className="btn-primary w-full">Enroll Now</button>
                </div>
              </div>
            </div>

            {/* Data Science & Analytics */}
            <div className="card-elevated">
              <div className="bg-green-600 w-full h-2 rounded-t-xl -m-6 mb-6"></div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="heading-4">Data Science & Analytics</h3>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Trending</span>
                </div>
                <p className="text-body">
                  Learn advanced data analysis techniques, statistical modeling, and visualization 
                  tools used in modern research and academic studies.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-small">16 weeks</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                    </svg>
                    <span className="text-small">200+ students</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-small">Hands-on projects</span>
                  </div>
                </div>
                <div className="pt-4">
                  <button className="btn-primary w-full">Enroll Now</button>
                </div>
              </div>
            </div>

            {/* Academic Writing */}
            <div className="card-elevated">
              <div className="bg-purple-600 w-full h-2 rounded-t-xl -m-6 mb-6"></div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="heading-4">Academic Writing</h3>
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">Essential</span>
                </div>
                <p className="text-body">
                  Develop professional writing skills for research papers, grant proposals, 
                  and academic publications that meet international standards.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-small">8 weeks</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                    </svg>
                    <span className="text-small">120+ students</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-small">Peer review</span>
                  </div>
                </div>
                <div className="pt-4">
                  <button className="btn-primary w-full">Enroll Now</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Programs */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-2">All Programs</h2>
            <p className="text-body max-w-3xl mx-auto">
              Explore our complete catalog of programs designed to support your research journey 
              from beginner to advanced levels.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Foundation Programs */}
            <div className="card">
              <h3 className="heading-3 mb-6 text-blue-900">Foundation Programs</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Research Fundamentals</h4>
                    <p className="text-small text-gray-600">6 weeks • Beginner</p>
                  </div>
                  <button className="btn-secondary">View Details</button>
                </div>
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Statistics for Research</h4>
                    <p className="text-small text-gray-600">10 weeks • Beginner</p>
                  </div>
                  <button className="btn-secondary">View Details</button>
                </div>
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Literature Review</h4>
                    <p className="text-small text-gray-600">4 weeks • Beginner</p>
                  </div>
                  <button className="btn-secondary">View Details</button>
                </div>
              </div>
            </div>

            {/* Advanced Programs */}
            <div className="card">
              <h3 className="heading-3 mb-6 text-green-900">Advanced Programs</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Machine Learning for Research</h4>
                    <p className="text-small text-gray-600">14 weeks • Advanced</p>
                  </div>
                  <button className="btn-secondary">View Details</button>
                </div>
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Research Ethics & Compliance</h4>
                    <p className="text-small text-gray-600">6 weeks • Intermediate</p>
                  </div>
                  <button className="btn-secondary">View Details</button>
                </div>
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Grant Writing & Funding</h4>
                    <p className="text-small text-gray-600">8 weeks • Intermediate</p>
                  </div>
                  <button className="btn-secondary">View Details</button>
                </div>
              </div>
            </div>

            {/* Specialized Programs */}
            <div className="card">
              <h3 className="heading-3 mb-6 text-purple-900">Specialized Programs</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Qualitative Research Methods</h4>
                    <p className="text-small text-gray-600">10 weeks • Intermediate</p>
                  </div>
                  <button className="btn-secondary">View Details</button>
                </div>
                <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Quantitative Research Design</h4>
                    <p className="text-small text-gray-600">12 weeks • Intermediate</p>
                  </div>
                  <button className="btn-secondary">View Details</button>
                </div>
                <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Mixed Methods Research</h4>
                    <p className="text-small text-gray-600">14 weeks • Advanced</p>
                  </div>
                  <button className="btn-secondary">View Details</button>
                </div>
              </div>
            </div>

            {/* Professional Development */}
            <div className="card">
              <h3 className="heading-3 mb-6 text-yellow-900">Professional Development</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Research Presentation Skills</h4>
                    <p className="text-small text-gray-600">6 weeks • All Levels</p>
                  </div>
                  <button className="btn-secondary">View Details</button>
                </div>
                <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Academic Networking</h4>
                    <p className="text-small text-gray-600">4 weeks • All Levels</p>
                  </div>
                  <button className="btn-secondary">View Details</button>
                </div>
                <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Research Career Planning</h4>
                    <p className="text-small text-gray-600">8 weeks • All Levels</p>
                  </div>
                  <button className="btn-secondary">View Details</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Features */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-2">Why Choose Our Programs?</h2>
            <p className="text-body max-w-3xl mx-auto">
              Our programs are designed with your success in mind, featuring cutting-edge curriculum, 
              expert instruction, and practical application opportunities.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="heading-4">Expert Faculty</h3>
              <p className="text-body">
                Learn from industry-leading researchers and academics with years of practical experience.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="heading-4">Hands-on Learning</h3>
              <p className="text-body">
                Apply your knowledge through real-world projects and practical research assignments.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="heading-4">Peer Support</h3>
              <p className="text-body">
                Connect with fellow researchers and build lasting professional relationships.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="heading-4">Certification</h3>
              <p className="text-body">
                Earn recognized certificates that enhance your professional credibility and career prospects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-green-900 text-white">
        <div className="container text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="heading-2 text-white">Ready to Start Your Research Journey?</h2>
            <p className="text-xl text-green-100">
              Join hundreds of students who have transformed their research careers through our comprehensive programs. 
              Choose the program that fits your goals and start building your future today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-green-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Browse All Programs
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-900 transition-colors">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Programs

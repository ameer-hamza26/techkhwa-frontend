import React from 'react'

const CoreValues = () => {
  return (
    <div>
      {/* Hero Section */}
      <section id="core-values" className="bg-purple-50 py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="heading-1">
              Our <span className="text-purple-900">Core Values</span>
            </h1>
            <p className="text-body text-lg">
              At Techkhwa, our core values are the foundation of everything we do. They guide our decisions, 
              shape our culture, and define our commitment to excellence in research education.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Excellence */}
            <div className="card-elevated text-center">
              <div className="bg-blue-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="heading-3 mb-4">Excellence</h3>
              <p className="text-body mb-6">
                We maintain the highest standards in all our programs, continuously striving for improvement 
                and delivering exceptional educational experiences that exceed expectations.
              </p>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">What This Means:</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Rigorous academic standards</li>
                  <li>• Continuous program improvement</li>
                  <li>• Quality assurance processes</li>
                  <li>• Student success focus</li>
                </ul>
              </div>
            </div>

            {/* Innovation */}
            <div className="card-elevated text-center">
              <div className="bg-green-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="heading-3 mb-4">Innovation</h3>
              <p className="text-body mb-6">
                We embrace new technologies, methodologies, and approaches to stay at the forefront of 
                research education and provide cutting-edge learning experiences.
              </p>
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">What This Means:</h4>
                <ul className="text-sm text-green-800 space-y-1">
                  <li>• Latest research methodologies</li>
                  <li>• Technology integration</li>
                  <li>• Creative problem solving</li>
                  <li>• Forward-thinking approaches</li>
                </ul>
              </div>
            </div>

            {/* Collaboration */}
            <div className="card-elevated text-center">
              <div className="bg-purple-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="heading-3 mb-4">Collaboration</h3>
              <p className="text-body mb-6">
                We believe in the power of teamwork and foster collaborative learning environments where 
                students, faculty, and industry professionals work together towards common goals.
              </p>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">What This Means:</h4>
                <ul className="text-sm text-purple-800 space-y-1">
                  <li>• Team-based learning</li>
                  <li>• Peer support systems</li>
                  <li>• Industry partnerships</li>
                  <li>• Community building</li>
                </ul>
              </div>
            </div>

            {/* Integrity */}
            <div className="card-elevated text-center">
              <div className="bg-yellow-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="heading-3 mb-4">Integrity</h3>
              <p className="text-body mb-6">
                We conduct all our activities with honesty, transparency, and ethical standards, 
                ensuring trust and credibility in everything we do.
              </p>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h4 className="font-semibold text-yellow-900 mb-2">What This Means:</h4>
                <ul className="text-sm text-yellow-800 space-y-1">
                  <li>• Ethical research practices</li>
                  <li>• Transparent processes</li>
                  <li>• Honest communication</li>
                  <li>• Accountability</li>
                </ul>
              </div>
            </div>

            {/* Diversity & Inclusion */}
            <div className="card-elevated text-center">
              <div className="bg-red-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="heading-3 mb-4">Diversity & Inclusion</h3>
              <p className="text-body mb-6">
                We celebrate diversity and create inclusive environments where everyone feels valued, 
                respected, and empowered to contribute their unique perspectives.
              </p>
              <div className="bg-red-50 p-4 rounded-lg">
                <h4 className="font-semibold text-red-900 mb-2">What This Means:</h4>
                <ul className="text-sm text-red-800 space-y-1">
                  <li>• Equal opportunities</li>
                  <li>• Diverse perspectives</li>
                  <li>• Inclusive culture</li>
                  <li>• Respect for all</li>
                </ul>
              </div>
            </div>

            {/* Continuous Learning */}
            <div className="card-elevated text-center">
              <div className="bg-indigo-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="heading-3 mb-4">Continuous Learning</h3>
              <p className="text-body mb-6">
                We foster a culture of lifelong learning, encouraging curiosity, growth, and adaptation 
                in an ever-evolving research landscape.
              </p>
              <div className="bg-indigo-50 p-4 rounded-lg">
                <h4 className="font-semibold text-indigo-900 mb-2">What This Means:</h4>
                <ul className="text-sm text-indigo-800 space-y-1">
                  <li>• Lifelong learning mindset</li>
                  <li>• Skill development</li>
                  <li>• Knowledge sharing</li>
                  <li>• Growth opportunities</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values in Action */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-2">Our Values in Action</h2>
            <p className="text-body max-w-3xl mx-auto">
              See how our core values translate into real-world impact and shape the experiences 
              of our students and community.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="card">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="heading-4 mb-2">Excellence in Practice</h3>
                    <p className="text-body">
                      Our rigorous quality assurance processes ensure that every program meets the highest 
                      academic standards, with regular reviews and updates based on industry feedback.
                    </p>
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="heading-4 mb-2">Innovation in Education</h3>
                    <p className="text-body">
                      We integrate cutting-edge technologies like AI, machine learning, and data analytics 
                      into our curriculum, preparing students for the future of research.
                    </p>
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="heading-4 mb-2">Collaborative Environment</h3>
                    <p className="text-body">
                      Our peer-to-peer learning model and industry mentorship programs create strong 
                      networks that extend far beyond the classroom.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-8">
              <div className="card">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-yellow-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="heading-4 mb-2">Ethical Standards</h3>
                    <p className="text-body">
                      We maintain strict ethical guidelines in all research activities, ensuring 
                      responsible conduct and transparency in our academic practices.
                    </p>
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="heading-4 mb-2">Inclusive Community</h3>
                    <p className="text-body">
                      Our diverse student body and faculty create a rich learning environment where 
                      different perspectives and experiences are valued and celebrated.
                    </p>
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="heading-4 mb-2">Lifelong Learning</h3>
                    <p className="text-body">
                      Our alumni network provides ongoing learning opportunities and professional 
                      development, ensuring continuous growth throughout careers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment Statement */}
      <section className="section bg-blue-900 text-white">
        <div className="container text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="heading-2 text-white">Our Commitment to You</h2>
            <p className="text-xl text-blue-100">
              These core values are not just words on a page – they are the living principles that guide 
              every decision we make, every program we create, and every interaction we have with our community.
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <p className="text-lg text-white leading-relaxed">
                "We are committed to upholding these values in everything we do, from curriculum development 
                to student support, from faculty recruitment to industry partnerships. Our values are our 
                promise to you – a promise of excellence, innovation, collaboration, integrity, diversity, 
                and continuous learning."
              </p>
              <div className="mt-6">
                <p className="text-blue-200 font-semibold">— The Techkhwa Leadership Team</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Join Our Community
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors">
                Learn More About Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CoreValues

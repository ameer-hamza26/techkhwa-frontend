import React from 'react'

const ColorSchemeExample = () => {
  return (
    <div className="container section">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="heading-1">Professional Color Scheme</h1>
        <p className="text-body max-w-2xl mx-auto">
          A clean, professional design system built with Tailwind CSS featuring navy blue primary colors and sophisticated grays.
        </p>
      </div>

      {/* Color Palette Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {/* Primary Colors */}
        <div className="card">
          <h3 className="heading-4 mb-4">Primary Colors</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-900 rounded"></div>
              <span className="text-small">blue-900 (Deep Navy)</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded"></div>
              <span className="text-small">blue-600 (Electric Blue)</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded"></div>
              <span className="text-small">blue-100 (Light Blue)</span>
            </div>
          </div>
        </div>

        {/* Status Colors */}
        <div className="card">
          <h3 className="heading-4 mb-4">Status Colors</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-500 rounded"></div>
              <span className="text-small">green-500 (Success)</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-yellow-500 rounded"></div>
              <span className="text-small">yellow-500 (Warning)</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-red-500 rounded"></div>
              <span className="text-small">red-500 (Error)</span>
            </div>
          </div>
        </div>

        {/* Neutral Colors */}
        <div className="card">
          <h3 className="heading-4 mb-4">Neutral Colors</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-900 rounded"></div>
              <span className="text-small">gray-900 (Dark)</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-500 rounded"></div>
              <span className="text-small">gray-500 (Medium)</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-100 rounded"></div>
              <span className="text-small">gray-100 (Light)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Button Examples */}
      <div className="mb-16">
        <h2 className="heading-2 mb-8">Button Styles</h2>
        <div className="flex flex-wrap gap-4">
          <button className="btn-primary">Primary Button</button>
          <button className="btn-secondary">Secondary Button</button>
          <button className="btn-accent">Accent Button</button>
        </div>
      </div>

      {/* Alert Examples */}
      <div className="mb-16">
        <h2 className="heading-2 mb-8">Alert Messages</h2>
        <div className="space-y-4">
          <div className="alert-success">
            <strong>Success!</strong> Your action was completed successfully.
          </div>
          <div className="alert-warning">
            <strong>Warning!</strong> Please review your input before proceeding.
          </div>
          <div className="alert-error">
            <strong>Error!</strong> Something went wrong. Please try again.
          </div>
          <div className="alert-info">
            <strong>Info!</strong> Here's some helpful information for you.
          </div>
        </div>
      </div>

      {/* Form Example */}
      <div className="mb-16">
        <h2 className="heading-2 mb-8">Form Elements</h2>
        <div className="max-w-md">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input 
                className="input" 
                type="email" 
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input 
                className="input" 
                type="password" 
                placeholder="Enter your password"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Error State
              </label>
              <input 
                className="input input-error" 
                type="text" 
                placeholder="This field has an error"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Success State
              </label>
              <input 
                className="input input-success" 
                type="text" 
                placeholder="This field is valid"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Typography Examples */}
      <div className="mb-16">
        <h2 className="heading-2 mb-8">Typography</h2>
        <div className="space-y-6">
          <div>
            <h1 className="heading-1">Heading 1 - Main Title</h1>
            <h2 className="heading-2">Heading 2 - Section Title</h2>
            <h3 className="heading-3">Heading 3 - Subsection Title</h3>
            <h4 className="heading-4">Heading 4 - Component Title</h4>
          </div>
          <div>
            <p className="text-body">
              This is body text that provides the main content for your website. It should be easy to read and well-spaced for optimal user experience.
            </p>
            <p className="text-small">
              This is small text used for captions, metadata, or secondary information.
            </p>
            <p className="text-muted">
              This is muted text for less important information or disabled states.
            </p>
          </div>
        </div>
      </div>

      {/* Card Examples */}
      <div className="mb-16">
        <h2 className="heading-2 mb-8">Card Components</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card">
            <h3 className="heading-4 mb-3">Standard Card</h3>
            <p className="text-body">
              This is a standard card with subtle shadow and hover effects. Perfect for displaying content blocks.
            </p>
            <button className="btn-primary mt-4">Learn More</button>
          </div>
          <div className="card-elevated">
            <h3 className="heading-4 mb-3">Elevated Card</h3>
            <p className="text-body">
              This is an elevated card with stronger shadow and more prominent hover effects. Great for featured content.
            </p>
            <button className="btn-accent mt-4">Get Started</button>
          </div>
        </div>
      </div>

      {/* Navigation Example */}
      <div className="mb-16">
        <h2 className="heading-2 mb-8">Navigation</h2>
        <nav className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex space-x-8">
            <a href="#" className="nav-link nav-link-active">Home</a>
            <a href="#" className="nav-link">About</a>
            <a href="#" className="nav-link">Services</a>
            <a href="#" className="nav-link">Contact</a>
          </div>
        </nav>
      </div>
    </div>
  )
}

export default ColorSchemeExample

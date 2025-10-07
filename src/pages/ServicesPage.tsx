import { CheckCircle, Droplets, Trees, Wrench, Palette, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesPage = () => {
  const services = [
    {
      icon: <Palette className="h-8 w-8 text-green-600" />,
      title: "Garden Design & Planning",
      description: "Custom landscape design tailored to Australian conditions. We create beautiful, sustainable gardens that thrive in your local climate.",
      features: ["3D Design Visualization", "Native Plant Selection", "Seasonal Planning", "Budget-Friendly Options"],
      image: "https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      icon: <Trees className="h-8 w-8 text-green-600" />,
      title: "Lawn Installation & Maintenance",
      description: "Professional lawn installation using premium Australian turf varieties. Ongoing maintenance services to keep your lawn healthy year-round.",
      features: ["Premium Turf Installation", "Fertilization Programs", "Weed Control", "Seasonal Maintenance"],
      image: "https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      icon: <Droplets className="h-8 w-8 text-green-600" />,
      title: "Irrigation & Drainage Systems",
      description: "Efficient water management solutions including automated irrigation systems and proper drainage to protect your landscape investment.",
      features: ["Smart Irrigation Systems", "Drip Irrigation", "Drainage Solutions", "Water Conservation"],
      image: "https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      icon: <Wrench className="h-8 w-8 text-green-600" />,
      title: "Hardscaping & Outdoor Features",
      description: "Transform your outdoor space with patios, walkways, retaining walls, and decorative features that add value and beauty.",
      features: ["Patio Installation", "Retaining Walls", "Garden Paths", "Outdoor Lighting"],
      image: "https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      icon: <Trees className="h-8 w-8 text-green-600" />,
      title: "Tree & Shrub Services",
      description: "Professional tree planting, pruning, and removal services. We help maintain the health and beauty of your landscape trees.",
      features: ["Tree Planting", "Professional Pruning", "Tree Removal", "Disease Treatment"],
      image: "https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      icon: <Shield className="h-8 w-8 text-green-600" />,
      title: "Landscape Maintenance",
      description: "Ongoing maintenance services to keep your landscape looking its best. Regular care programs tailored to Australian seasons.",
      features: ["Monthly Maintenance", "Seasonal Cleanups", "Fertilization", "Pest Control"],
      image: "https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 to-green-800 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Professional Landscaping Services in Australia
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto">
            From garden design to complete landscape transformations, we offer comprehensive landscaping solutions 
            tailored to Australian conditions and your budget.
          </p>
          <Link
            to="/contact"
            className="bg-white text-green-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
            onClick={() => window.gtag && window.gtag('event', 'cta_click', {
              event_category: 'engagement',
              event_label: 'services_hero_quote'
            })}
          >
            Get Free Service Quote
          </Link>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Complete Landscaping Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide full-service landscaping with competitive pricing, quality materials, 
              and professional installation across Australia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={`${service.title} - Professional landscaping services Australia`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
                  <div className="absolute top-4 left-4 bg-white p-3 rounded-full">
                    {service.icon}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link
                    to="/contact"
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 text-center block"
                    onClick={() => window.gtag && window.gtag('event', 'service_inquiry', {
                      event_category: 'engagement',
                      event_label: service.title.toLowerCase().replace(/\s+/g, '_')
                    })}
                  >
                    Get Quote for This Service
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Landscaping Services?
            </h2>
            <p className="text-xl text-gray-600">
              Quality, reliability, and affordability - that's what sets us apart in the Australian landscaping industry
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Quality Guaranteed</h3>
              <p className="text-gray-600">Premium materials, professional installation, and workmanship warranty on all landscaping projects.</p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Fully Licensed & Insured</h3>
              <p className="text-gray-600">Licensed landscaping contractors with comprehensive insurance coverage for your peace of mind.</p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trees className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Eco-Friendly Practices</h3>
              <p className="text-gray-600">Sustainable landscaping using native Australian plants and water-efficient irrigation systems.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Gallery Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Landscape Transformations
            </h2>
            <p className="text-xl text-gray-600">
              See how we've transformed Australian properties with our professional landscaping services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative overflow-hidden rounded-2xl shadow-lg">
              <img
                src="https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Before and after landscaping transformation Australia"
                className="w-full h-64 object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 px-3 py-1 rounded-full">
                <span className="text-sm font-semibold text-gray-900">Brisbane Project</span>
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-2xl shadow-lg">
              <img
                src="https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional landscaping work Australia before after"
                className="w-full h-64 object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 px-3 py-1 rounded-full">
                <span className="text-sm font-semibold text-gray-900">Sydney Project</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Start Your Landscaping Project?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
            Contact us today for a free consultation and detailed quote. Professional landscaping services with competitive pricing across Australia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-green-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
              onClick={() => window.gtag && window.gtag('event', 'cta_click', {
                event_category: 'engagement',
                event_label: 'services_bottom_contact'
              })}
            >
              Get Free Consultation
            </Link>
            <a
              href="tel:+61412345678"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-600 font-bold py-4 px-8 rounded-lg text-lg transition-all duration-200"
              onClick={() => window.gtag && window.gtag('event', 'phone_click', {
                event_category: 'engagement',
                event_label: 'services_call_now'
              })}
            >
              Call (04) 1234 5678
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
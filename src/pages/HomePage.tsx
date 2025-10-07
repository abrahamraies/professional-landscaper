import { Link } from 'react-router-dom';
import { Star, Award, Users, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

const HomePage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const testimonials = [
    {
      name: "Sarah Mitchell",
      location: "Brisbane, QLD",
      rating: 5,
      text: "Absolutely thrilled with our new garden design! The team was professional, punctual, and delivered exactly what we envisioned. Highly recommend their landscaping services."
    },
    {
      name: "Michael Thompson", 
      location: "Gold Coast, QLD",
      rating: 5,
      text: "Best landscapers in Australia! They transformed our backyard into a beautiful outdoor living space. Great value for money and exceptional quality work."
    },
    {
      name: "Emma Wilson",
      location: "Sydney, NSW", 
      rating: 5,
      text: "Professional landscaping at its finest. From consultation to completion, everything was handled perfectly. Our property value has definitely increased!"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-green-100 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Australia's Premier 
                <span className="text-green-600"> Landscaping</span> Experts
              </h1>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Transform your outdoor space with professional landscaping services. 
                15+ years of experience creating stunning gardens and landscapes across Australia.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-200 transform hover:scale-105 text-center shadow-lg"
                  onClick={() => window.gtag && window.gtag('event', 'cta_click', {
                    event_category: 'engagement',
                    event_label: 'hero_get_quote'
                  })}
                >
                  Get Free Quote Today
                </Link>
                <Link
                  to="/services"
                  className="bg-white border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-200 text-center shadow-lg"
                >
                  View Our Services
                </Link>
              </div>
            </div>
            <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <img
                src="https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional Australian landscaping services - beautiful garden design"
                className="rounded-2xl shadow-2xl w-full h-auto"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              About GreenScape Landscaping
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your trusted Australian landscaping professionals with over 15 years of experience creating beautiful outdoor spaces
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Professional Landscaping Services Across Australia
              </h3>
              <p className="text-lg text-gray-700 mb-6">
                Since 2009, GreenScape Landscaping has been transforming Australian homes and commercial properties 
                with exceptional landscaping services. Our certified team specializes in garden design, lawn installation, 
                irrigation systems, and complete outdoor transformations.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                We pride ourselves on delivering quality workmanship, using premium materials, and providing 
                outstanding customer service. Every project is tailored to Australian climate conditions and 
                your specific needs and budget.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-green-50 rounded-lg">
                  <Award className="h-12 w-12 text-green-600 mx-auto mb-3" />
                  <h4 className="font-bold text-gray-900 mb-2">Certified Landscapers</h4>
                  <p className="text-gray-600">Licensed & Insured</p>
                </div>
                <div className="text-center p-6 bg-green-50 rounded-lg">
                  <Clock className="h-12 w-12 text-green-600 mx-auto mb-3" />
                  <h4 className="font-bold text-gray-900 mb-2">15+ Years Experience</h4>
                  <p className="text-gray-600">Proven Track Record</p>
                </div>
              </div>
            </div>
            
            <div>
              <img
                src="https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Experienced Australian landscaping team at work"
                className="rounded-2xl shadow-lg w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center mb-16">
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">500+</div>
              <p className="text-gray-600">Projects Completed</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">15+</div>
              <p className="text-gray-600">Years Experience</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">100%</div>
              <p className="text-gray-600">Client Satisfaction</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">24/7</div>
              <p className="text-gray-600">Emergency Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Our Australian Clients Say
            </h2>
            <p className="text-xl text-gray-600">
              Don't just take our word for it - hear from satisfied customers across Australia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Transform Your Outdoor Space?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
            Get a free consultation and quote for your landscaping project. 
            Professional service, competitive prices, guaranteed results.
          </p>
          <Link
            to="/contact"
            className="bg-white text-green-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
            onClick={() => window.gtag && window.gtag('event', 'cta_click', {
              event_category: 'engagement', 
              event_label: 'bottom_get_quote'
            })}
          >
            Get Your Free Quote Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
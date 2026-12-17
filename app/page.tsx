import React from 'react';
import Navbar from '../components/Navbar';
import Scrollytelling from '../components/Scrollytelling';
import DomeGallery from '../components/DomeGallery';

export default function Home() {
  return (
    <div className="main-container">
      <Navbar />
      <Scrollytelling />
      
      {/* Packaging Solutions */}
      <section className="solutions-section" id="services">
        <div className="solutions-left">
          <p className="eyebrow">OUR SERVICES</p>
          <h2 className="hero-title" style={{ fontSize: '64px' }}>PACKAGING<br/>SOLUTIONS<br/><span className="text-blue">ACROSS</span><br/>INDUSTRIES.</h2>
          <p className="hero-desc" style={{ maxWidth: '400px' }}>We offer a wide range of packaging materials and solutions for different business needs.</p>
          <button className="btn-secondary" style={{ alignSelf: 'flex-start' }}>EXPLORE PRODUCTS →</button>
        </div>
        <div className="solutions-right">
          <div className="gallery-track">
            {[
              { num: '01', title: 'FLEXIBLE PACKAGING', desc: 'Pouches, rolls and films.' },
              { num: '02', title: 'LABELS & STICKERS', desc: 'Custom printed labels for your brand.' },
              { num: '03', title: 'ALUMINIUM FOIL LIDS', desc: 'For food and beverage packaging.' },
              { num: '04', title: 'CUSTOM PACKAGING', desc: 'Tailored solutions for your requirements.' }
            ].map((item, idx) => (
              <div className="gallery-item" key={idx}>
                <div className="gallery-image-wrapper">
                  <img src={`https://placehold.co/400x533/e9e9e9/888888?text=Product+${idx + 1}`} alt={item.title} />
                </div>
                <div className="gallery-num">{item.num}</div>
                <h3 className="gallery-title" style={{ fontSize: '24px' }}>{item.title}</h3>
                <p className="gallery-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="why-us-section" id="why-us">
        <div className="why-image-col">
          <img src="https://placehold.co/800x1200/e9e9e9/888888?text=Industrial+Factory" alt="Industrial Factory" />
        </div>
        <div className="why-content-col">
          <p className="eyebrow">OUR ADVANTAGE</p>
          <h2 className="hero-title" style={{ fontSize: '64px' }}>BUILT FOR<br/><span className="text-blue">YOUR BUSINESS.</span></h2>
          
          <div className="benefits-grid">
            <div className="benefit-item">
              <div className="benefit-num">01</div>
              <h4 className="benefit-title">CONSISTENT QUALITY</h4>
              <p className="benefit-desc">Reliable materials and precise production.</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-num">02</div>
              <h4 className="benefit-title">CUSTOM SOLUTIONS</h4>
              <p className="benefit-desc">Packaging tailored to your requirements.</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-num">03</div>
              <h4 className="benefit-title">MODERN EQUIPMENT</h4>
              <p className="benefit-desc">Advanced printing and lamination technology.</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-num">04</div>
              <h4 className="benefit-title">ON-TIME DELIVERY</h4>
              <p className="benefit-desc">A team you can count on.</p>
            </div>
          </div>

          <div className="kpi-row">
            <div className="kpi-item">
              <h4 className="kpi-value">10+</h4>
              <p className="kpi-label">YEARS EXPERIENCE</p>
            </div>
            <div className="kpi-item">
              <h4 className="kpi-value">500+</h4>
              <p className="kpi-label">CLIENTS</p>
            </div>
            <div className="kpi-item">
              <h4 className="kpi-value">1000+</h4>
              <p className="kpi-label">PACKAGING SOLUTIONS</p>
            </div>
          </div>
        </div>
      </section>

      <DomeGallery />

      {/* FAQ — answers mirror the FAQPage structured data in layout.tsx */}
      <section className="faq-section" id="faq">
        <div className="faq-left">
          <p className="eyebrow">FAQ</p>
          <h2 className="hero-title">COMMON<br/><span className="text-blue">QUESTIONS.</span></h2>
        </div>
        <div className="faq-right">
          <details className="faq-item" open>
            <summary>
              What packaging solutions does First Packaging provide?
              <span className="faq-icon" aria-hidden="true">+</span>
            </summary>
            <p>
              First Packaging provides flexible packaging, labels and stickers,
              aluminium foil lids, custom packaging, and sustainable packaging
              options for businesses across food, beverage, healthcare, and
              industrial sectors.
            </p>
          </details>
          <details className="faq-item">
            <summary>
              Does First Packaging offer custom and sustainable packaging?
              <span className="faq-icon" aria-hidden="true">+</span>
            </summary>
            <p>
              Yes. First Packaging designs and manufactures custom packaging
              tailored to product specifications, including eco-friendly and
              sustainable material options.
            </p>
          </details>
          <details className="faq-item">
            <summary>
              How can I request a quote from First Packaging?
              <span className="faq-icon" aria-hidden="true">+</span>
            </summary>
            <p>
              You can request a quote by clicking Get a Quote on
              firstpackagingoman.com or emailing info@firstpackaging.com.
            </p>
          </details>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" id="contact">
        <div className="cta-bg">
          <img src="https://placehold.co/1920x1080/071923/222222?text=Background" alt="Background" />
        </div>
        <h2>LET&apos;S BUILD THE RIGHT<br/>PACKAGING FOR<br/><span className="text-blue">YOUR BUSINESS.</span></h2>
        <p className="cta-desc">Get in touch with our team for product details, samples or a custom quote.</p>
        <div className="button-group" style={{ position: 'relative', zIndex: 1 }}>
          <button className="btn-primary">GET A QUOTE →</button>
          <button className="btn-secondary btn-secondary--white">CONTACT US</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="logo" aria-label="First Packaging Home">
              <img src="/logo.svg" alt="First Packaging" className="logo-img" />
            </a>
            <p>Your partner for innovative and reliable packaging solutions across industries.</p>
            <div className="social-links">
              <a href="#">LinkedIn</a>
              <a href="#">Instagram</a>
              <a href="#">YouTube</a>
            </div>
          </div>
          <div className="footer-links-grid">
            <div className="footer-col">
              <h4>QUICK LINKS</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#services">Products</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>OUR PRODUCTS</h4>
              <ul>
                <li><a href="#">Flexible Packaging</a></li>
                <li><a href="#">Labels & Stickers</a></li>
                <li><a href="#">Aluminium Foil Lids</a></li>
                <li><a href="#">Custom Packaging</a></li>
                <li><a href="#">Sustainable Options</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>CONTACT US</h4>
              <ul>
                <li>UAE, Abu Dhabi</li>
                <li>info@firstpackaging.com</li>
                <li>+971 XX XXX XXXX</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src="/logomark.svg" alt="" aria-hidden="true" className="footer-logomark" />
            <p>© 2026 First Packaging. All rights reserved.</p>
          </div>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

import {
  FaFacebookF,
  FaEnvelope,
  FaPhone,
  FaLinkedinIn,
} from "react-icons/fa";
import { CheckCircle } from "lucide-react";
import { X } from "lucide-react";
import { useState } from "react";
import { Briefcase, Rocket, Globe } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6"; // New X icon
import "./../Components/CTA"
import CTA from "./../Components/CTA";

export default function FounderPortfolio() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="bg-gray-50 text-gray-900 font-sans">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#006881] to-[#006881] text-white py-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center">
          <img
            src="/assets/Images/Profile/display-picture.jpg"
            alt="Founder"
            className="w-48 h-48 rounded-full shadow-lg border-4 border-white object-cover"
          />
          <div className="md:ml-10 mt-6 md:mt-0 text-center md:text-left">
            <h1 className="text-4xl font-bold">MOHAMMED ARIF</h1>
            <p className="text-xl mt-2">Founder & Executive Director, BGE Pvt. Ltd.</p>
            <div className="flex justify-center md:justify-start gap-4 mt-4">
              <a
                href="https://www.facebook.com/share/16NV5Uw76e/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 p-3 rounded-full hover:bg-blue-500 transition"
              >
                <FaFacebookF size={16} />
              </a>
              <a href="https://www.linkedin.com/in/mohammed-arif-08b39916a"

                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 p-3 rounded-full hover:bg-blue-400 transition"
              >
                <FaLinkedinIn size={16} />
              </a>
              <a href="https://x.com/arifmohamm92527"

                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 p-3 rounded-full hover:bg-black transition"
              >
                <FaXTwitter size={16} />
              </a>
              <a
                href="mailto:mohammedarif@badarglobal.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 p-3 rounded-full hover:bg-red-500 transition"
              >
                <FaEnvelope size={16} />
              </a>
              <a href="tel:+1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 p-3 rounded-full hover:bg-green-500 transition">
                <FaPhone />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">About Founder</h2>
          <p className="text-gray-600 mt-2 max-w-l py-4 mx-auto text-justify">
            Mohammed Arif, the founder of Badar Global Enterprise Pvt Ltd,
            established the company in 2005 with a vision to deliver excellence across diverse industries.
            Headquartered in India and with a strategic branch in Saudi Arabia,
            Mohammed Arif has led the company to become a trusted name,
            successfully completing numerous projects and offering a wide range of innovative services.
            With an unwavering commitment to quality, innovation, and global collaboration,
            Mohammed Arif has built a legacy of transformative solutions,
            driving the company’s growth across borders and establishing Badar Global Enterprise as a leader in its field.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-10 items-start mb-12">
          {/* Left Image */}
          <div>
            <img
              src="/assets/Images/Profile/Founder-pic-profile-page.png"
              alt="About us"
              className="rounded-lg shadow-md object-cover w-full h-100"
            />
            <p className="text-gray-700 mt-12 text-justify">
              Under Mohammed Arif’s leadership, Badar Global Enterprise has grown from a visionary startup to
              a powerhouse with a strong presence in India and Saudi Arabia.
              His strategic foresight and dedication to fostering partnerships have enabled the company
              to undertake and deliver high-impact projects across various sectors.
            </p>
            <p className="text-gray-700 mt-8 text-justify">
              Looking toward the future, Mohammed Arif's legacy is defined by his commitment to sustainable growth and 
              empowering the next generation of leaders. He has championed significant investments in research and development, 
              ensuring that Badar Global Enterprise remains at the forefront of technological adoption and process optimization. 
              His vision continues to inspire the company’s trajectory, driving innovation and excellence in every endeavor.
            </p>
            <p className="text-gray-700 mt-8 text-justify">
              Beyond corporate success, his vision encompasses a strong sense of corporate social responsibility, 
              actively guiding the company to contribute positively to the communities in which it operates. 
              Through his unwavering dedication, Mohammed Arif has not only built a formidable enterprise but 
              has also established a resilient and adaptable business model poised for continued expansion and 
              influence in the global marketplace for years to come.
            </p>
          </div>

          {/* Right Content */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Mohammed Arif: Visionary Founder & Leader of Badar Global Enterprise Pvt Ltd
            </h3>

            <p className="text-gray-600 mb-4 text-justify">
              Mohammed Arif’s ability to anticipate market needs and adapt to changing global trends has been instrumental in positioning the company as
              a go-to provider of innovative and reliable services, earning accolades for both quality and efficiency.
            </p>

            {/* Bullet Points */}
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2">
                <CheckCircle className="text-[#006881] w-10 h-10" />
                <span className="text-gray-700 text-justify">
                  Visionary Leadership: Mohammed Arif founded Badar Global Enterprise Pvt Ltd in 2005, driving its growth into
                  a trusted name with branches in India and Saudi Arabia through strategic vision and innovative solutions.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-[#006881] w-10 h-10" />
                <span className="text-gray-700 text-justify">
                  Project Excellence: Under Mohammed Arif’s guidance, the company has successfully completed numerous high-impact projects,
                  delivering top-quality services across diverse sectors.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-[#006881] w-10 h-10" />
                <span className="text-gray-700 text-justify">
                  Global Impact: Mohammed Arif’s commitment to quality and sustainability has positioned Badar Global Enterprise as a leader,
                  fostering partnerships and contributing to economic and community development in India and Saudi Arabia.
                </span>
              </li>
            </ul>

            {/* Video Thumbnail with Play Button */}
            <div
              onClick={() => setIsOpen(true)}
              className="relative rounded-lg overflow-hidden shadow-md cursor-pointer group"
            >
              <img
                src="/assets/Images/Profile/Founder-pic-profile-page-v1.jpg"
                alt="Team work"
                className="w-full h-100 object-cover group-hover:scale-105 transition duration-300"
              />
              <button className="absolute inset-0 flex items-center justify-center bg-white/50 bg-opacity-40 text-[#6f1f34] text-6xl">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-16 w-16" viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M3 22v-20l18 10-18 10z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="max-w-7xl mx-auto text-gray-700 space-y-4">
          <p className="text-justify">
            His leadership philosophy emphasizes empowering teams, embracing cutting-edge technologies,
            and maintaining a client-centric approach, which has cultivated a culture of trust and innovation within the organization.
          </p>
          <p className="text-justify">
            By fostering sustainable practices and community engagement, Mohammed Arif ensures that Badar Global Enterprise not only achieves business success but also contributes meaningfully to the regions it serves,
            leaving a lasting impact on both local and international landscapes.
          </p>
        </div>

        {/* Video Modal */}
        {isOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
            <div className="relative w-full max-w-3xl bg-black rounded-lg overflow-hidden">
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-2 right-2 text-white bg-gray-800 p-2 rounded-full hover:bg-gray-700"
              >
                <X size={20} />
              </button>

              {/* YouTube Video */}
              <div className="aspect-video">
                <iframe
                  width="100%"
                  height="100%"
                  src=""
                  title="About Video"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Vision & Mission */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div className="bg-white shadow-md rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4 text-[#006881]">Vision</h3>
            <p className="text-gray-700 text-justify">
              To empower businesses worldwide by providing cutting-edge
              solutions and creating opportunities for growth, sustainability,
              and innovation.
            </p>
          </div>
          <div className="bg-white shadow-md rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4 text-[#006881]">Mission</h3>
            <p className="text-gray-700 text-justify">
              To build a global enterprise that values people, ethics, and
              technology while delivering transformative impact to clients and
              communities.
            </p>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-[#006881] py-20">
        <div className="max-w-6xl mx-auto px-6 text-white">
          <h2 className="text-4xl font-bold text-center mb-12">
            Key Achievements
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Achievement Card 1 */}
            <div className="bg-white text-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300">
              <h3 className="text-2xl font-semibold mb-3">
                Forbes 30 Under 40
              </h3>
              <p className="text-gray-600">
                Recognized as one of the top entrepreneurs shaping the future of tech.
              </p>
            </div>

            {/* Achievement Card 2 */}
            <div className="bg-white text-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300">
              <h3 className="text-2xl font-semibold mb-3">
                GlobalCorp IPO
              </h3>
              <p className="text-gray-600">
                Successfully led the company through a public listing, marking a major milestone in its growth journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Testimonials</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white shadow-md rounded-2xl p-6">
              <p className="text-gray-700 italic">
                "Expert execution, timely delivery, and top-quality work. The team’s approach to MEP maintenance and installation was highly commendable."
              </p>
              <p className="mt-4 font-semibold">— Andul Saleem, CEO of WCS</p>
            </div>
            <div className="bg-white shadow-md rounded-2xl p-6">
              <p className="text-gray-700 italic">
                "Their attention to detail and adherence to safety protocols ensured seamless installation of all mechanical, electrical, and plumbing systems. Highly recommended."
              </p>
              <p className="mt-4 font-semibold">
                — Mohammed Ali, Founder of Al Zabiha Pvt. Ltd.
              </p>
            </div>
          </div>
        </div>
      </section>
      <CTA />
    </div>
  );
}

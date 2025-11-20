import Hero from "../Components/Hero";
import { motion } from "framer-motion";
import { FaLinkedinIn, FaTwitter, FaInstagram, FaFacebookF, FaShieldAlt, FaLightbulb, FaUsers, FaHeart, FaChartLine, FaGraduationCap } from "react-icons/fa";
import CTA from "../Components/CTA";
import { departments, partners, teamCommitments, timeline } from './../Components/Team'
import { Fragment } from "react";


// Animation variants

const fadeUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" },
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  transition: { duration: 0.3 },
};

const staggerItem = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const cardHover = {
  whileHover: { scale: 1.05, y: -5, transition: { duration: 0.3 } },
};

export default function OurTeam() {

  return (
    <Fragment>
      {/* Hero */}
      <Hero
        title="Our Team"
        subtitle="Meet the dedicated professionals driving innovation and excellence."
        backgroundImage="/assets/Images/background/team-bg.jpg"
        bgPosition="center"
        className="bg-gradient-to-b from-gray-900/80 to-transparent bg-center bg-contain "
      />

      {/* Intro - Partners Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
              Meet Our Partners
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
              We're more than just a company — we're a family of innovators, creators, and leaders working together to shape the future.
            </p>
          </motion.div>

          {/* Partners Grid */}
          <motion.div
            {...staggerContainer}
            className="flex flex-wrap justify-center gap-8"
          >
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                {...staggerItem}
                {...cardHover}
                className="relative bg-white shadow-lg rounded-2xl p-8 text-center w-full max-w-xs border border-gray-100 hover:border-indigo-200 transition-all duration-300 overflow-hidden group"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  {/* <img
                    src={partner.img}
                    alt={partner.name}
                    className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-indigo-100 shadow-xl mb-4"
                  /> */}
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">{partner.name}</h4>
                  <span className="inline-block px-4 py-2 text-sm bg-indigo-100 text-[#006881] rounded-full font-medium mb-4">
                    {partner.role}
                  </span>
                  <div className="flex justify-center gap-4 mb-4">
                    <a
                      href={partner.linkedin}
                      className="text-gray-500 hover:text-[#006881] transition-colors p-2"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaLinkedinIn size={20} />
                    </a>
                    <a
                      href={partner.twitter}
                      className="text-gray-500 hover:text-[#006881] transition-colors p-2"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaTwitter size={20} />
                    </a>
                    <a
                      href={partner.instagram}
                      className="text-gray-500 hover:text-[#006881] transition-colors p-2"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaInstagram size={20} />
                    </a>
                    <a
                      href={partner.facebook}
                      className="text-gray-500 hover:text-[#006881] transition-colors p-2"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaFacebookF size={20} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* Departments */}
       {departments.map((dept, i) => (
        <section key={i} className={`${dept.bg} py-24`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            {/* Section Header */}
            <motion.div {...fadeUp} className="text-center mb-16 space-y-4">
              <h3
                className={`text-4xl md:text-5xl font-bold tracking-tight ${dept.text}`}
              >
                {dept.title}
              </h3>
              <p
                className={`text-lg max-w-3xl mx-auto leading-relaxed ${dept.desc}`}
              >
                {dept.description}
              </p>
              <div className="mx-auto w-24 h-1 bg-gradient-to-r from-[#006881] to-[#00a4b6] rounded-full mt-4"></div>
            </motion.div>

            {/* Team Members Grid */}
            <motion.div
              {...staggerContainer}
              className="flex flex-wrap justify-center gap-10"
            >
              {dept.members.map((member, index) => (
                <motion.div
                  key={index}
                  {...staggerItem}
                  {...cardHover}
                  className="relative bg-white shadow-xl rounded-2xl p-8 w-full max-w-xs min-h-[220px] flex flex-col justify-center items-center text-center border border-gray-100 hover:border-[#006881]/40 hover:shadow-2xl transition-all duration-300 group"
                >
                  {/* Background glow on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#006881]/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

                  {/* Card Content */}
                  <div className="relative z-10 flex flex-col items-center justify-center h-full space-y-3">
                    {/* Optional Member Image */}
                    {/* <img
                      src={member.image}
                      alt={member.name}
                      className="w-28 h-28 rounded-full object-cover border-4 border-[#006881]/20 shadow-md mb-4"
                    /> */}

                    <h4 className="text-xl font-semibold text-gray-900">
                      {member.name}
                    </h4>

                    <p className="text-[#006881] font-medium text-sm">
                      {member.role}
                    </p>

                    {member.specialization && (
                      <p className="text-sm text-gray-600 italic">
                        {member.specialization}
                      </p>
                    )}

                    <p className="text-sm font-medium text-gray-700 bg-[#006881]/10 px-3 py-2 rounded-full">
                      {`Experience: ${member.experience}`}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      ))}

      {/* Team Commitments Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
              Our Team Commitments
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
              These core principles guide everything we do, ensuring we deliver value and maintain the highest standards.
            </p>
          </motion.div>

          <motion.div
            {...staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {teamCommitments.map((commitment, i) => {
              const Icon = commitment.icon;
              return (
                <motion.div
                  key={i}
                  {...staggerItem}
                  {...cardHover}
                  className="bg-gray-50 rounded-2xl p-8 text-center border border-gray-200 hover:border-[#006881] transition-all duration-300 group"
                >
                  <div className="relative mb-6">
                    <div className="w-16 h-16 bg-[#006881] text-white rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#6f1f34] transition-colors">
                      <Icon size={28} />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{commitment.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{commitment.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 bg-[#006881] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp}>
            <blockquote className="text-2xl md:text-3xl italic leading-relaxed mb-8">
              "The strength of our team lies not in the individual, but in our unity. Together, we make the impossible possible."
            </blockquote>
            <cite className="text-lg font-semibold not-italic">— Mohammed Arif, Founder BGE</cite>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Our Journey
          </h3>

          <div className="relative ml-6">
            {/* The timeline line */}
            <div className="absolute left-3 top-0 h-full w-1 bg-[#006881] hidden sm:block"></div>

            {timeline.map((event, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative mb-10 flex flex-col sm:flex-row items-start sm:items-center gap-6"
              >
                {/* Timeline dot */}
                <div className="z-10 flex-shrink-0 w-7 h-7 rounded-full bg-[#006881] flex items-center justify-center text-white text-sm font-bold shadow-md border-4 border-white sm:ml-[-0.2rem]">
                  ✓
                </div>

                {/* Card content */}
                <div className="bg-white shadow-md rounded-xl p-6 sm:w-[80%] ml-0 sm:ml-6">
                  <h4 className="text-xl font-semibold text-gray-800">
                    <span className="text-[#006881] font-bold">{event.year}</span> —{" "}
                    {event.title}
                  </h4>
                  <p className="text-gray-600 mt-2">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </Fragment>
  );
}
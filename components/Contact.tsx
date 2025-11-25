'use client';

import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-black/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-12"></div>

          <div className="text-center mb-12">
            <p className="text-lg text-gray-300 mb-8">
              I'm always open to discussing new opportunities, collaborations, or data projects.
              Feel free to reach out!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              className="bg-gray-800/50 p-8 rounded-lg border border-gray-700 hover:border-purple-500 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <FaEnvelope className="text-purple-500 text-2xl" />
                  <div>
                    <div className="text-gray-400 text-sm">Email</div>
                    <a href="mailto:your.email@example.com" className="hover:text-purple-400 transition-colors">
                      tachapol.false@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <FaLinkedin className="text-purple-500 text-2xl" />
                  <div>
                    <div className="text-gray-400 text-sm">LinkedIn</div>
                    <a href="https://linkedin.com/in/tachapol/" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">
                      Tachapol Chaimongkolsup
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <FaGithub className="text-purple-500 text-2xl" />
                  <div>
                    <div className="text-gray-400 text-sm">GitHub</div>
                    <a href="https://github.com/Tachapol" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">
                      @Tachapol
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.form
              className="bg-gray-800/50 p-8 rounded-lg border border-gray-700"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm text-gray-400 mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-gray-400 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm text-gray-400 mb-2">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:border-purple-500 focus:outline-none transition-colors resize-none"
                    placeholder="Your message..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
                >
                  Send Message
                </button>
              </div>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

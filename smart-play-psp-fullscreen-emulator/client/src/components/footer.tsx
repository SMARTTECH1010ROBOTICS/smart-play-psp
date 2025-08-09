import { motion } from "framer-motion";
import { Github, MessageCircle, Twitter } from "lucide-react";

export default function Footer() {
  const footerLinks = {
    Features: [
      { label: "ROM Loading", href: "#" },
      { label: "Multiplayer Support", href: "#" },
      { label: "Cloud Saves", href: "#cloud-saves" },
      { label: "Graphics Enhancement", href: "#" },
    ],
    Support: [
      { label: "Documentation", href: "#" },
      { label: "Community", href: "#" },
      { label: "Bug Reports", href: "#" },
      { label: "Feature Requests", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: MessageCircle, href: "#", label: "Discord" },
    { icon: Github, href: "#", label: "GitHub" },
  ];

  return (
    <footer className="py-12 relative">
      <div className="container mx-auto px-6">
        <div className="bg-slate-50 rounded-2xl p-8 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand Section */}
            <div>
              <motion.div
                className="flex items-center space-x-3 mb-4"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <motion.i
                  className="fas fa-gamepad text-2xl text-sky-blue"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <span className="text-xl font-bold bg-gradient-to-r from-sky-blue to-accent-blue bg-clip-text text-transparent">
                  Smart Play PSP
                </span>
              </motion.div>
              <p className="text-gray-600 mb-4">
                Professional PSP emulation with enhanced features and cloud integration.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      className="text-deep-blue hover:text-sky-blue transition-colors duration-300"
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.3 }}
                    >
                      <IconComponent className="w-5 h-5" />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Links Sections */}
            {Object.entries(footerLinks).map(([title, links], index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
              >
                <h3 className="font-semibold text-gray-800 mb-4">{title}</h3>
                <ul className="space-y-2 text-gray-600">
                  {links.map((link) => (
                    <li key={link.label}>
                      <motion.a
                        href={link.href}
                        className="hover:text-deep-blue transition-colors duration-300 relative group"
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        {link.label}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-deep-blue transition-all duration-300 group-hover:w-full"></span>
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="border-t border-gray-300 mt-8 pt-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <p className="text-gray-600 mb-2">
              © 2024 Smart Play PSP. Professional PSP Emulation Software.
            </p>
            <p className="text-gray-800 font-semibold">
              Programmed by SMART_TECH&#123;AJIBADE SAMUEL&#125;
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}

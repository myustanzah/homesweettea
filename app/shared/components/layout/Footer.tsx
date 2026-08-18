import Link from 'next/link';
import { UtensilsCrossed, 
  UtensilsCrossed as Instagram, 
  UtensilsCrossed as Twitter, 
  UtensilsCrossed as Facebook, 
  UtensilsCrossed as Youtube, 
  MapPin, 
  Phone, 
  Mail } from 'lucide-react';

const footerLinks = {
  'Quick Links': [
    { href: '/',         label: 'Home'      },
    { href: '/products', label: 'Menu'      },
    { href: '/cart',     label: 'Cart'      },
    { href: '/checkout', label: 'Checkout'  },
  ],
  'Categories': [
    { href: '/products?category=food',    label: 'Food'     },
    { href: '/products?category=drinks',  label: 'Drinks'   },
    { href: '/products?category=dessert', label: 'Desserts' },
  ],
  'Company': [
    { href: '/aboutus', label: 'About Us'    },
    { href: '/careers', label: 'Careers'     },
    { href: '/blog', label: 'Blog'        },
    { href: '/press', label: 'Press'       },
  ],
};

type FooterLink = { href: string; label: string };

const socials = [
  { icon: <Instagram size={18} />, href: '#', label: 'Instagram' },
  { icon: <Twitter size={18} />, href: '#', label: 'Twitter' },
  { icon: <Facebook size={18} />, href: '#', label: 'Facebook' },
  { icon: <Youtube size={18} />, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="page-container py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                <UtensilsCrossed size={18} className="text-white" />
              </div>
              <span className="font-syne font-bold text-xl text-white">
                Fresh<span className="text-primary-400">Bite</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Fresh. Fast. Flavorful. We bring the best local flavours to your door—
              crafted with love and delivered with speed.
            </p>

            {/* Contact */}
            <div className="space-y-2 text-sm">
              {[
                { icon: <MapPin size={14} />, text: 'Jl. Sudirman No. 123, Jakarta' },
                { icon: <Phone  size={14} />, text: '+62 21 5555 0123'              },
                { icon: <Mail   size={14} />, text: 'hello@freshbite.id'            },
              ].map((c) => (
                <div key={c.text} className="flex items-center gap-2 text-gray-400">
                  <span className="text-primary-400 flex-shrink-0">{c.icon}</span>
                  {c.text}
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 bg-gray-800 hover:bg-primary-500 rounded-xl flex items-center justify-center transition-colors duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-syne font-bold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {(links as FooterLink[]).map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm text-gray-400 hover:text-primary-400 transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} FreshBite. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}


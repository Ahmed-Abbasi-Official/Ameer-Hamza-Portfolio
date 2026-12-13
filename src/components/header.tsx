'use client';

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { Menu, X, Sun, Moon, Cog } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Research', href: '#research' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed w-full bg-white/80 dark:bg-dark-100/80 backdrop-blur-sm z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold uppercase tracking-wide text-primary-600 dark:text-primary-400">
            <Cog className="w-6 h-6 text-amber-500 animate-spin-slow" />
            M. Ameer Hamza
          </Link>

          <div className="hidden sm:flex items-center space-x-3 lg:space-x-6 text-sm lg:text-base">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400 transition-colors cursor-pointer after:content-[''] after:absolute after:w-full after:h-[2px] after:bg-[#0087ca] after:bottom-0 after:left-0 after:scale-x-0 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
              >
                {item.name}
              </Link>
            ))}

            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg bg-gray-100 dark:bg-dark-200 cursor-pointer hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              aria-label="Theme Changer"
            >
              {mounted ? (
                theme === 'dark' ? (
                  <Sun size={20} className="dark:scale-100" />
                ) : (
                  <Moon size={20} className="dark:scale-0" />
                )
              ) : null}
            </button>
          </div>

          <div className="sm:hidden flex items-center">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 mr-2 rounded-lg bg-gray-100 dark:bg-dark-200"
              aria-label="Theme Changer"
            >
              {mounted ? (
                theme === 'dark' ? (
                  <Sun size={20} />
                ) : (
                  <Moon size={20} />
                )
              ) : null}
            </button>
            <button onClick={toggleMenu} className="text-gray-700 dark:text-gray-200" aria-label='Hamburger'>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="sm:hidden mt-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block py-2 text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400 cursor-pointer 
                   relative after:content-[''] after:absolute after:w-full after:h-[2px] after:bg-[#0087ca] after:bottom-0 after:left-0 after:scale-x-0 
                   after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 focus:after:scale-x-100 active:after:scale-x-100"
                onClick={toggleMenu}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </nav>
      <div className="absolute bottom-0 left-0 h-0.5 bg-amber-500" style={{ width: `${progress}%` }} />
    </header>
  );
};

export default Header;
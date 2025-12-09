'use client';

import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/Button';
import { Link } from './ui/Link';

const navigation = [
  { name: 'About', href: '#about', label: '소개 섹션으로 이동' },
  { name: 'Skills', href: '#skills', label: '기술 스택 섹션으로 이동' },
  { name: 'Projects', href: '#projects', label: '프로젝트 섹션으로 이동' },
  { name: 'Contact', href: '#contact', label: '연락 섹션으로 이동' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="메인 네비게이션">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="#"
            className="text-2xl font-bold text-foreground hover:text-primary transition-colors no-underline"
            aria-label="홈으로 이동"
          >
            <span className="font-mono">{'<Dev />'}</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8" role="list">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-secondary hover:text-foreground transition-colors no-underline"
                aria-label={item.label}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <Button
            onPress={() => setIsMenuOpen(!isMenuOpen)}
            variant="ghost"
            className="md:hidden p-2"
            aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            id="mobile-menu"
            className="md:hidden py-4 border-t border-border"
            role="list"
          >
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block py-3 text-base font-medium text-secondary hover:text-foreground transition-colors no-underline"
                aria-label={item.label}
                onPress={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}


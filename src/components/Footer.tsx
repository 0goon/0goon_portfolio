'use client';

import { Github, Linkedin, Mail } from 'lucide-react';
import { Link } from './ui/Link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-sm text-secondary">
              © {currentYear} Portfolio. All rights reserved.
            </p>
            <p className="text-xs text-secondary mt-1">
              Designed & Built with ❤️ using Next.js
            </p>
          </div>

          {/* Social Links */}
          <nav className="flex items-center gap-4" aria-label="소셜 미디어 링크">
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-secondary hover:text-foreground hover:bg-muted transition-all no-underline"
              aria-label="GitHub 프로필 보기"
            >
              <Github size={20} />
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-secondary hover:text-foreground hover:bg-muted transition-all no-underline"
              aria-label="LinkedIn 프로필 보기"
            >
              <Linkedin size={20} />
            </Link>
            <Link
              href="mailto:your@email.com"
              className="p-2 rounded-lg text-secondary hover:text-foreground hover:bg-muted transition-all no-underline"
              aria-label="이메일 보내기"
            >
              <Mail size={20} />
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}


'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from './ui/Link';
import { Button } from './ui/Button';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16" aria-label="히어로 섹션">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-primary font-mono text-sm sm:text-base"
          >
            안녕하세요, 저는
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground"
          >
            크리에이티브
            <br />
            <span className="text-primary">프론트엔드 개발자</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg sm:text-xl text-secondary max-w-2xl mx-auto leading-relaxed"
          >
            사용자 경험을 최우선으로 생각하며, 
            <br className="hidden sm:block" />
            아름답고 기능적인 웹 애플리케이션을 만듭니다.
          </motion.p>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex items-center justify-center gap-4 pt-4"
            role="list"
            aria-label="소셜 미디어 링크"
          >
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border hover:border-primary hover:bg-muted transition-all"
              aria-label="GitHub 프로필 보기"
            >
              <Github size={20} />
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border hover:border-primary hover:bg-muted transition-all"
              aria-label="LinkedIn 프로필 보기"
            >
              <Linkedin size={20} />
            </Link>
            <Link
              href="mailto:your@email.com"
              className="p-3 rounded-full border border-border hover:border-primary hover:bg-muted transition-all"
              aria-label="이메일 보내기"
            >
              <Mail size={20} />
            </Link>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
          >
            <Button
              onPress={() => {
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              variant="primary"
              size="lg"
            >
              프로젝트 보기
            </Button>
            <Button
              onPress={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              variant="outline"
              size="lg"
            >
              연락하기
            </Button>
          </motion.div>
        </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            aria-label="아래로 스크롤"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <ArrowDown className="text-secondary" size={24} aria-hidden="true" />
            </motion.div>
          </motion.div>
      </div>
    </section>
  );
}


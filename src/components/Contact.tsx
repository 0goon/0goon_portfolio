'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Send } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/Button';
import { TextField } from './ui/TextField';
import { TextArea } from './ui/TextArea';
import { Link } from './ui/Link';
import { Form } from 'react-aria-components';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // 실제 구현 시 API 호출
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30" aria-labelledby="contact-heading">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 id="contact-heading" className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Contact
          </h2>
          <p className="text-lg text-secondary max-w-2xl mx-auto">
            함께 일하고 싶으시다면 언제든 연락주세요
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">
                연락처 정보
              </h3>
              <nav className="space-y-4" aria-label="연락처 정보">
                <Link
                  href="mailto:your@email.com"
                  className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary transition-colors group no-underline"
                  aria-label="이메일로 연락하기: your@email.com"
                >
                  <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors" aria-hidden="true">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-secondary">Email</p>
                    <p className="font-medium text-foreground">your@email.com</p>
                  </div>
                </Link>

                <Link
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary transition-colors group no-underline"
                  aria-label="GitHub 프로필 방문하기"
                >
                  <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors" aria-hidden="true">
                    <Github size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-secondary">GitHub</p>
                    <p className="font-medium text-foreground">github.com/yourname</p>
                  </div>
                </Link>

                <Link
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary transition-colors group no-underline"
                  aria-label="LinkedIn 프로필 방문하기"
                >
                  <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors" aria-hidden="true">
                    <Linkedin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-secondary">LinkedIn</p>
                    <p className="font-medium text-foreground">linkedin.com/in/yourname</p>
                  </div>
                </Link>
              </nav>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Form
              onSubmit={handleSubmit}
              className="space-y-6"
              aria-label="연락처 문의 폼"
            >
              <TextField
                name="name"
                label="이름"
                placeholder="홍길동"
                isRequired
                autoComplete="name"
              />

              <TextField
                name="email"
                type="email"
                label="이메일"
                placeholder="your@email.com"
                isRequired
                autoComplete="email"
              />

              <TextArea
                name="message"
                label="메시지"
                placeholder="프로젝트에 대해 이야기해주세요..."
                rows={5}
                isRequired
              />

              <Button
                type="submit"
                isDisabled={isSubmitting}
                variant="primary"
                size="lg"
                className="w-full"
              >
                {isSubmitting ? (
                  '전송 중...'
                ) : (
                  <>
                    <Send size={20} />
                    메시지 보내기
                  </>
                )}
              </Button>

              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-primary font-medium"
                  role="status"
                  aria-live="polite"
                >
                  메시지가 성공적으로 전송되었습니다! 감사합니다.
                </motion.div>
              )}
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


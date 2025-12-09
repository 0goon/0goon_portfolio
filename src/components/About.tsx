'use client';

import { motion } from 'framer-motion';
import { Code2, Lightbulb, Rocket, Users } from 'lucide-react';

const values = [
  {
    icon: Code2,
    title: '깔끔한 코드',
    description: '읽기 쉽고 유지보수가 용이한 코드를 작성합니다.',
  },
  {
    icon: Lightbulb,
    title: '창의적 사고',
    description: '문제를 새로운 관점에서 바라보고 혁신적으로 해결합니다.',
  },
  {
    icon: Rocket,
    title: '빠른 실행',
    description: '아이디어를 빠르게 프로토타입으로 구현합니다.',
  },
  {
    icon: Users,
    title: '협업 중시',
    description: '팀원들과의 원활한 소통과 협업을 중요하게 생각합니다.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8" aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 id="about-heading" className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            About Me
          </h2>
          <p className="text-lg text-secondary max-w-2xl mx-auto">
            끊임없이 배우고 성장하는 개발자입니다
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
              안녕하세요!
              <br />
              <span className="text-primary">프론트엔드 개발자</span>입니다.
            </h3>
            <p className="text-secondary leading-relaxed">
              사용자 중심의 웹 경험을 만드는 것에 열정을 가지고 있습니다. 
              최신 웹 기술을 활용하여 성능과 접근성, 그리고 아름다운 디자인을 
              모두 갖춘 애플리케이션을 개발합니다.
            </p>
            <p className="text-secondary leading-relaxed">
              3년 이상의 실무 경험을 통해 다양한 프로젝트를 성공적으로 수행했으며, 
              팀과 함께 성장하는 것을 즐깁니다.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
            role="list"
            aria-label="핵심 가치"
          >
            {values.map((value, index) => (
              <motion.article
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-border bg-muted/50 hover:border-primary transition-colors"
                role="listitem"
              >
                <value.icon className="text-primary mb-4" size={32} aria-hidden="true" />
                <h4 className="font-semibold text-foreground mb-2">{value.title}</h4>
                <p className="text-sm text-secondary leading-relaxed">
                  {value.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}


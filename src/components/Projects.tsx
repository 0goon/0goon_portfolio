'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Link } from './ui/Link';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: '사용자 친화적인 쇼핑 경험을 제공하는 풀스택 전자상거래 플랫폼입니다. 장바구니, 결제, 주문 관리 기능을 포함합니다.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe', 'PostgreSQL'],
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
  {
    title: 'Task Management App',
    description: '팀 협업을 위한 직관적인 작업 관리 애플리케이션입니다. 드래그 앤 드롭, 실시간 동기화, 알림 기능을 제공합니다.',
    tech: ['React', 'TypeScript', 'Firebase', 'Material-UI'],
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
  {
    title: 'Weather Dashboard',
    description: '실시간 날씨 정보와 일주일 예보를 제공하는 반응형 대시보드입니다. 위치 기반 서비스와 데이터 시각화를 구현했습니다.',
    tech: ['React', 'Chart.js', 'OpenWeather API', 'Styled Components'],
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
  {
    title: 'Portfolio CMS',
    description: '개발자를 위한 포트폴리오 콘텐츠 관리 시스템입니다. 마크다운 에디터와 이미지 최적화 기능을 포함합니다.',
    tech: ['Next.js', 'MDX', 'Prisma', 'TailwindCSS'],
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
  {
    title: 'Social Media Dashboard',
    description: '여러 소셜 미디어 플랫폼의 데이터를 한 곳에서 관리하는 분석 대시보드입니다.',
    tech: ['Vue.js', 'TypeScript', 'D3.js', 'Express.js'],
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
  {
    title: 'AI Chat Assistant',
    description: 'OpenAI API를 활용한 대화형 AI 어시스턴트입니다. 스트리밍 응답과 대화 히스토리 저장 기능이 있습니다.',
    tech: ['Next.js', 'OpenAI API', 'Vercel AI SDK', 'Redis'],
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8" aria-labelledby="projects-heading">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 id="projects-heading" className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Projects
          </h2>
          <p className="text-lg text-secondary max-w-2xl mx-auto">
            열정을 담아 만든 프로젝트들입니다
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative rounded-2xl border border-border bg-background p-6 hover:border-primary transition-all hover:shadow-lg"
              aria-labelledby={`project-title-${index}`}
            >
              <h3 id={`project-title-${index}`} className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-secondary text-sm leading-relaxed mb-4">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6" role="list" aria-label="사용 기술">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-muted text-foreground border border-border"
                    role="listitem"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <nav className="flex gap-4" aria-label={`${project.title} 링크`}>
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-secondary hover:text-foreground transition-colors no-underline"
                  aria-label={`${project.title} GitHub 저장소 보기`}
                >
                  <Github size={16} aria-hidden="true" />
                  <span>코드</span>
                </Link>
                <Link
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-secondary hover:text-foreground transition-colors no-underline"
                  aria-label={`${project.title} 데모 보기`}
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  <span>데모</span>
                </Link>
              </nav>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}


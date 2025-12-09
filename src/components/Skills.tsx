'use client';

import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'HTML5 / CSS3', level: 98 },
    ],
  },
  {
    title: 'Backend & Tools',
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'Git / GitHub', level: 90 },
      { name: 'RESTful API', level: 85 },
      { name: 'Docker', level: 70 },
    ],
  },
  {
    title: 'Design & Others',
    skills: [
      { name: 'Figma', level: 85 },
      { name: 'Responsive Design', level: 95 },
      { name: 'UI/UX Design', level: 80 },
      { name: 'Accessibility', level: 85 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30" aria-labelledby="skills-heading">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 id="skills-heading" className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Skills
          </h2>
          <p className="text-lg text-secondary max-w-2xl mx-auto">
            지속적으로 학습하고 발전하는 기술 스택
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-foreground mb-6">
                {category.title}
              </h3>
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">
                        {skill.name}
                      </span>
                      <span className="text-sm text-secondary font-mono" aria-label={`숙련도 ${skill.level}퍼센트`}>
                        {skill.level}%
                      </span>
                    </div>
                    <div 
                      className="h-2 bg-border rounded-full overflow-hidden"
                      role="progressbar"
                      aria-label={`${skill.name} 숙련도`}
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{
                          duration: 1,
                          delay: categoryIndex * 0.2 + skillIndex * 0.1,
                          ease: 'easeOut',
                        }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


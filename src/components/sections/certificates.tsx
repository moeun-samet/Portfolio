'use client';

import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { AnimatedTitle } from '@/components/animations/animated-title';
import { Card } from '@/components/ui/card';
import { useTranslation } from '@/hooks/use-translation';

export function Certificates() {
  const { t } = useTranslation();

  return (
    <section id="certificates" className="relative py-20">
      <div className="container mx-auto px-4">
        <header className="mb-12 text-center">
          <AnimatedTitle
            text={t('certificates.title')}
            className="mb-4 justify-center text-4xl font-bold gradient-text md:text-5xl"
          />
          <p className="text-lg text-gray-600 dark:text-gray-400">
            {t('certificates.subtitle')}
          </p>
        </header>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl"
        >
          <Card className="flex flex-col items-center border-dashed p-10 text-center sm:p-14">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500">
              <Award className="h-8 w-8" aria-hidden="true" />
            </div>
            <h3 className="mb-2 text-xl font-semibold">
              {t('certificates.emptyTitle')}
            </h3>
            <p className="max-w-md text-gray-600 dark:text-gray-400">
              {t('certificates.emptyDescription')}
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

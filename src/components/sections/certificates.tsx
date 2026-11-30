'use client';

import { motion } from 'framer-motion';
import { Award, CalendarDays, GraduationCap } from 'lucide-react';
import Image from 'next/image';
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
          <Card className="overflow-hidden p-0 transition-all duration-300 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10">
            <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500" />
            <div className="bg-white p-3 sm:p-5">
              <a
                href="/images/certificates/ccna-introduction-to-networks.jpeg"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('certificates.ccna.openImage')}
                className="block"
              >
                <Image
                  src="/images/certificates/ccna-introduction-to-networks.jpeg"
                  alt={t('certificates.ccna.imageAlt')}
                  width={1290}
                  height={841}
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="h-auto w-full rounded-md object-contain"
                />
              </a>
            </div>
            <div className="flex flex-col gap-6 p-6 sm:flex-row sm:p-8">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500">
                <Award className="h-8 w-8" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-300">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  Cisco Networking Academy
                </span>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
                  {t('certificates.ccna.title')}
                </h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  {t('certificates.ccna.issuer')}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-gray-200 pt-4 text-sm text-gray-600 dark:border-white/10 dark:text-gray-400">
                  <span>{t('certificates.ccna.recipient')}</span>
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-blue-500" aria-hidden="true" />
                    {t('certificates.ccna.completed')}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

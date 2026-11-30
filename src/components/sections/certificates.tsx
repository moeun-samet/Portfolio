'use client';

import { motion } from 'framer-motion';
import { Award, CalendarDays, GraduationCap } from 'lucide-react';
import Image from 'next/image';
import { AnimatedTitle } from '@/components/animations/animated-title';
import { Card } from '@/components/ui/card';
import { useTranslation } from '@/hooks/use-translation';

export function Certificates() {
  const { t } = useTranslation();
  const certificates = [
    {
      id: 'internship',
      image: '/images/certificates/ione-backend-developer-internship.jpeg',
      width: 3898,
      height: 2677,
      issuer: 'iOne Co., Ltd.',
    },
    {
      id: 'ccna',
      image: '/images/certificates/ccna-introduction-to-networks.jpeg',
      width: 1290,
      height: 841,
      issuer: 'Cisco Networking Academy',
    },
    {
      id: 'etecWebJquery',
      image: '/images/certificates/etec-web-development-jquery-certificate.jpeg',
      width: 5699,
      height: 8044,
      issuer: 'ETEC Center',
    },
    {
      id: 'etecCpp',
      image: '/images/certificates/etec-cpp-oop-algorithms-certificate.jpeg',
      width: 5606,
      height: 7980,
      issuer: 'ETEC Center',
    },
    {
      id: 'etecWebVue',
      image: '/images/certificates/etec-web-development-vue-certificate.jpeg',
      width: 5335,
      height: 7607,
      issuer: 'ETEC Center',
    },
    {
      id: 'etecPython',
      image: '/images/certificates/etec-python-flask-certificate.jpeg',
      width: 5328,
      height: 7791,
      issuer: 'ETEC Center',
    },
    {
      id: 'antCpp',
      image: '/images/certificates/ant-c-cpp-certificate.jpeg',
      width: 3957,
      height: 2737,
      issuer: 'ANT Technology Training School',
    },
    {
      id: 'highSchool',
      image: '/images/certificates/cambodia-high-school-certificate.jpeg',
      width: 1185,
      height: 1630,
      issuer: 'Ministry of Education, Youth and Sport',
    },
  ];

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

        <div className="mx-auto grid max-w-4xl gap-8">
          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden p-0 transition-all duration-300 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10">
                <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500" />
                <div className="bg-white p-3 sm:p-5">
                  <a
                    href={certificate.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t(`certificates.${certificate.id}.openImage`)}
                    className="block"
                  >
                    <Image
                      src={certificate.image}
                      alt={t(`certificates.${certificate.id}.imageAlt`)}
                      width={certificate.width}
                      height={certificate.height}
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
                      {certificate.issuer}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
                      {t(`certificates.${certificate.id}.title`)}
                    </h3>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                      {t(`certificates.${certificate.id}.issuerDescription`)}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-gray-200 pt-4 text-sm text-gray-600 dark:border-white/10 dark:text-gray-400">
                      <span>{t(`certificates.${certificate.id}.recipient`)}</span>
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays className="h-4 w-4 text-blue-500" aria-hidden="true" />
                        {t(`certificates.${certificate.id}.completed`)}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

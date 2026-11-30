'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ArrowLeft, CalendarDays } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatedTitle } from '@/components/animations/animated-title';
import { Card } from '@/components/ui/card';
import { useTranslation } from '@/hooks/use-translation';

export function Certificates({ limit, showBackLink = false }: { limit?: number; showBackLink?: boolean }) {
  const { t } = useTranslation();
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);
  const imageDialogRef = useRef<HTMLDialogElement>(null);
  const certificates = [
    {
      id: 'internship',
      image: '/images/certificates/ione-backend-developer-internship.jpeg',
      issuer: 'iOne Co., Ltd.',
    },
    {
      id: 'ccna',
      image: '/images/certificates/ccna-introduction-to-networks.jpeg',
      issuer: 'Cisco Networking Academy',
    },
    {
      id: 'etecWebJquery',
      image: '/images/certificates/etec-web-development-jquery-certificate.jpeg',
      issuer: 'ETEC Center',
    },
    {
      id: 'etecCpp',
      image: '/images/certificates/etec-cpp-oop-algorithms-certificate.jpeg',
      issuer: 'ETEC Center',
    },
    {
      id: 'etecWebVue',
      image: '/images/certificates/etec-web-development-vue-certificate.jpeg',
      issuer: 'ETEC Center',
    },
    {
      id: 'etecPython',
      image: '/images/certificates/etec-python-flask-certificate.jpeg',
      issuer: 'ETEC Center',
    },
    {
      id: 'antCpp',
      image: '/images/certificates/ant-c-cpp-certificate.jpeg',
      issuer: 'ANT Technology Training School',
    },
    {
      id: 'highSchool',
      image: '/images/certificates/cambodia-high-school-certificate.jpeg',
      issuer: 'Ministry of Education, Youth and Sport',
    },
  ];

  useEffect(() => {
    if (selectedImage && !imageDialogRef.current?.open) {
      imageDialogRef.current?.showModal();
    }
  }, [selectedImage]);

  const displayedCertificates = limit ? certificates.slice(0, limit) : certificates;
  const hasMoreCertificates = displayedCertificates.length < certificates.length;

  return (
    <section id="certificates" className="relative py-20">
      <div className="container mx-auto px-4">
        {showBackLink && (
          <Link
            href="/#certificates"
            className="mb-8 inline-flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-blue-500 dark:text-gray-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t('certificates.backToPortfolio')}
          </Link>
        )}
        <header className="mb-12 text-center">
          <AnimatedTitle
            text={t('certificates.title')}
            className="mb-4 justify-center text-4xl font-bold gradient-text md:text-5xl"
          />
          <p className="text-lg text-gray-600 dark:text-gray-400">
            {t('certificates.subtitle')}
          </p>
        </header>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {displayedCertificates.map((certificate, index) => (
            <motion.div
              key={certificate.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
            >
              <Card className="group flex h-full flex-col overflow-hidden p-0 transition-all duration-300 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10">
                <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500" />
                <div className="relative aspect-[4/3] bg-white p-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedImage({
                        src: certificate.image,
                        alt: t(`certificates.${certificate.id}.imageAlt`),
                      })
                    }
                    aria-label={t(`certificates.${certificate.id}.openImage`)}
                    className="absolute inset-2 block"
                  >
                    <Image
                      fill
                      src={certificate.image}
                      alt={t(`certificates.${certificate.id}.imageAlt`)}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="rounded-md object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="min-w-0">
                    <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-300">
                      <Award className="h-4 w-4" aria-hidden="true" />
                      {certificate.issuer}
                    </span>
                    <h3 className="line-clamp-2 text-lg font-bold text-gray-900 dark:text-white">
                      {t(`certificates.${certificate.id}.title`)}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm text-gray-600 dark:text-gray-400">
                      {t(`certificates.${certificate.id}.issuerDescription`)}
                    </p>
                  </div>
                  <div className="mt-auto flex flex-col gap-2 border-t border-gray-200 pt-4 text-xs text-gray-600 dark:border-white/10 dark:text-gray-400">
                    <span>{t(`certificates.${certificate.id}.recipient`)}</span>
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 shrink-0 text-blue-500" aria-hidden="true" />
                      {t(`certificates.${certificate.id}.completed`)}
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
        {limit && hasMoreCertificates && (
          <div className="mt-8 text-center">
            <Link
              href="/certificates"
              className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 px-5 py-2.5 text-sm font-semibold text-blue-600 transition-colors hover:bg-blue-500/10 dark:text-blue-300"
            >
              {t('certificates.viewAll')} ({certificates.length})
            </Link>
          </div>
        )}
      </div>
      <dialog
        ref={imageDialogRef}
        onClose={() => setSelectedImage(null)}
        aria-label={t('certificates.imagePreview')}
        className="fixed m-auto h-[92dvh] max-h-none w-[96vw] max-w-6xl border-0 bg-transparent p-0 text-white backdrop:bg-black/90"
      >
        {selectedImage && (
          <div className="flex h-full flex-col">
            <div className="shrink-0 pb-3">
              <button
                type="button"
                onClick={() => imageDialogRef.current?.close()}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white/20"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {t('certificates.backFromImage')}
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image
                fill
                src={selectedImage.src}
                alt={selectedImage.alt}
                sizes="96vw"
                className="object-contain"
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

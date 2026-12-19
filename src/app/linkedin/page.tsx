import React from 'react';
import { Metadata, Viewport } from 'next';
import LinkedInClient from '@/components/LinkedInClient';

export const metadata: Metadata = {
  title: 'LinkedIn | Rishvin Reddy — Professional Profile',
  description:
    "Explore Rishvin Reddy's professional highlights, engineering projects, internships, research, and curated LinkedIn updates. B.Tech CSE student at Woxsen University — Cybersecurity, IoT, Blockchain, and Software Engineering.",
  applicationName: 'Rishvin Reddy Portfolio',
  generator: 'Next.js',
  referrer: 'origin-when-cross-origin',
  keywords: [
    'Rishvin Reddy LinkedIn',
    'Rishvin Reddy professional profile',
    'Erolla Rishvin Reddy LinkedIn',
    'Rishvin Reddy cybersecurity engineer',
    'Rishvin Reddy IoT engineer',
    'Rishvin Reddy blockchain developer',
    'Woxsen University CSE student',
    'Rishvin Labs founder',
    'engineering internships India',
    'cybersecurity student India',
    'software engineering portfolio LinkedIn',
    'Data Lake Solutions Cyber Security Intern',
    'Datalake Techsol Pvt. Ltd.',
    'Cyber Nexus Club Woxsen University Technical Lead',
    'Contra Freelance Web Developer',
    'Truelancer.com Freelance Full-Stack Software Developer',
    'Pegasystems National Internship Program 2026',
    'Internship Studio Web Design Intern',
    'Fiverr Freelance Full-Stack Developer',
    'Cyber Nexus Woxsen',
    'Cyber Nexus Technical Community',
    'Rishvin Reddy Cyber Nexus',
  ],
  authors: [{ name: 'Erolla Rishvin Reddy', url: 'https://rishvinreddy.vercel.app' }],
  creator: 'Erolla Rishvin Reddy',
  publisher: 'Rishvin Labs',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: 'https://rishvinreddy.vercel.app/linkedin',
    languages: {
      'en-US': 'https://rishvinreddy.vercel.app/linkedin',
      'en-IN': 'https://rishvinreddy.vercel.app/linkedin',
    },
  },
  openGraph: {
    title: 'LinkedIn | Rishvin Reddy — Professional Profile',
    description:
      "Professional highlights, engineering projects, internships, and curated updates from Rishvin Reddy's LinkedIn.",
    url: 'https://rishvinreddy.vercel.app/linkedin',
    siteName: 'Rishvin Reddy Engineering Portfolio',
    images: [
      {
        url: 'https://rishvinreddy.vercel.app/icon.png',
        width: 1200,
        height: 630,
        alt: 'Rishvin Reddy — LinkedIn Professional Profile',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LinkedIn | Rishvin Reddy — Professional Profile',
    description:
      'Professional highlights, engineering projects, internships, and curated updates.',
    creator: '@RishvinReddy',
    images: ['https://rishvinreddy.vercel.app/icon.png'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
  manifest: '/manifest.json',
  category: 'technology',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  colorScheme: 'light dark',
};

export default function LinkedInPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Person',
                '@id': 'https://rishvinreddy.vercel.app/#person',
                name: 'Erolla Rishvin Reddy',
                alternateName: ['Rishvin Reddy'],
                url: 'https://rishvinreddy.vercel.app/',
                image: 'https://rishvinreddy.vercel.app/icon.png',
                sameAs: [
                  'https://github.com/RishvinReddy',
                  'https://www.linkedin.com/in/rishvinreddy',
                  'https://youtube.com/@rishvinreddy',
                  'https://rishvin-labs.vercel.app/',
                  'https://contra.com/rishvin_reddy_q9b3351r',
                  'https://www.truelancer.com/freelancer/rishvinreddy',
                ],
                jobTitle: [
                  'Software Engineer',
                  'Cybersecurity Researcher',
                  'IoT Systems Developer',
                  'Founder @ Rishvin Labs',
                ],
                worksFor: [
                  {
                    '@type': 'Organization',
                    name: 'Data Lake Solutions',
                    description: 'Technology Intern — Cyber Security',
                  },
                  {
                    '@type': 'Organization',
                    name: 'Rishvin Labs',
                    description: 'Founder & Software Engineer',
                  },
                  {
                    '@type': 'Organization',
                    name: 'Pegasystems',
                    description: 'Pega Platform Intern (National Internship Program 2026)',
                  },
                  {
                    '@type': 'Organization',
                    name: 'Fiverr',
                    description: 'Freelance Full-Stack Developer',
                  },
                  {
                    '@type': 'Organization',
                    name: 'Contra',
                    url: 'https://contra.com/rishvin_reddy_q9b3351r',
                    description: 'Freelance Web Developer',
                  },
                  {
                    '@type': 'Organization',
                    name: 'Truelancer.com',
                    url: 'https://www.truelancer.com/freelancer/rishvinreddy',
                    description: 'Freelance Full-Stack Software Developer',
                  },
                  {
                    '@type': 'Organization',
                    name: 'Internship Studio',
                    description: 'Website Design and Development Intern',
                  },
                ],
                memberOf: {
                  '@type': 'Organization',
                  name: 'Cyber Nexus Club, Woxsen University',
                  url: 'https://cybernexuswoxsen.vercel.app/',
                  description:
                    'Technical Lead — student-led technical community at Woxsen University focused on cybersecurity, blockchain, Internet of Things, and research & engineering.',
                },
                alumniOf: {
                  '@type': 'CollegeOrUniversity',
                  name: 'Woxsen University',
                  department: 'School of Technology — Computer Science & Engineering',
                },
                hasCredential: [
                  {
                    '@type': 'EducationalOccupationalCredential',
                    credentialCategory: 'Patent',
                    name: 'IoT Connectivity Device (Government of India Registered Design Patent)',
                    identifier: 'Design No. 470097-001',
                    recognizedBy: {
                      '@type': 'GovernmentOrganization',
                      name: 'Patent Office, Government of India',
                    },
                  },
                  {
                    '@type': 'EducationalOccupationalCredential',
                    credentialCategory: 'Certification',
                    name: 'Pegasystems National Internship Program 2026',
                    identifier: 'PEGA-SW-NIP-2026-586',
                    recognizedBy: {
                      '@type': 'Organization',
                      name: 'Pegasystems × SmartBridge',
                    },
                  },
                ],
                knowsAbout: [
                  'Cybersecurity',
                  'Digital Forensics',
                  'Internet of Things (IoT)',
                  'Blockchain',
                  'Hyperledger Fabric',
                  'Pega Platform',
                  'React',
                  'Next.js',
                  'TypeScript',
                  'Python',
                  'Scapy',
                  'Hardware Design',
                ],
              },
              {
                '@type': 'WebPage',
                '@id': 'https://rishvinreddy.vercel.app/linkedin/#webpage',
                url: 'https://rishvinreddy.vercel.app/linkedin',
                name: 'LinkedIn | Rishvin Reddy — Professional Profile',
                isPartOf: {
                  '@id': 'https://rishvinreddy.vercel.app/#website',
                },
                about: {
                  '@id': 'https://rishvinreddy.vercel.app/#person',
                },
                description:
                  "Verified professional highlights, engineering work history, education, skills, certifications, and public updates from Rishvin Reddy.",
              },
              {
                '@type': 'ProfilePage',
                url: 'https://rishvinreddy.vercel.app/linkedin',
                mainEntity: {
                  '@id': 'https://rishvinreddy.vercel.app/#person',
                },
              },
            ],
          }),
        }}
      />
      <LinkedInClient />
    </>
  );
}

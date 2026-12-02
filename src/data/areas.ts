export interface Area {
  slug: string;
  name: string;
  intro: string;
  highlights: string[];
}

export const areas: Area[] = [
  {
    slug: 'woodbridge',
    name: 'Woodbridge',
    intro: 'We provide gutter installation and repair throughout Woodbridge. From seamless systems to guards and downspout work, we help homeowners manage roof water effectively.',
    highlights: [
      'Local service across Woodbridge neighborhoods',
      'Experience with common Northern Virginia home styles',
      'Clear recommendations after every inspection',
    ],
  },
  {
    slug: 'springfield',
    name: 'Springfield',
    intro: 'Springfield homeowners rely on us for gutter installation, replacement, and repair. We communicate clearly and work carefully on occupied homes.',
    highlights: [
      'Coverage throughout Springfield',
      'Support for both new installation and repairs',
      'Attention to pitch, capacity, and discharge',
    ],
  },
  {
    slug: 'lake-ridge',
    name: 'Lake Ridge',
    intro: 'Lake Ridge is part of our service area for gutter installation and maintenance. Whether you need new gutters or guards, we respond with a practical plan.',
    highlights: [
      'Service across Lake Ridge communities',
      'Capability with seamless aluminum systems',
      'Flexible scheduling for homeowners',
    ],
  },
  {
    slug: 'dale-city',
    name: 'Dale City',
    intro: 'Dale City properties are within our service territory for gutter work. We help homeowners address leaks, sagging runs, and undersized systems.',
    highlights: [
      'Service for Dale City residents',
      'Focus on durable installations and clear pricing',
      'Honest assessments of repair vs. replacement',
    ],
  },
  {
    slug: 'lorton',
    name: 'Lorton',
    intro: 'Lorton homeowners can request gutter installation, cleaning, and repair. We bring careful evaluation to every property.',
    highlights: [
      'Coverage for Lorton-area homes',
      'Experience with one- and two-story installations',
      'Clear communication from estimate through completion',
    ],
  },
  {
    slug: 'occoquan',
    name: 'Occoquan',
    intro: 'Occoquan residents can count on us for gutter installation and related drainage work. We provide practical solutions for overflow and discharge issues.',
    highlights: [
      'Convenient service for Occoquan properties',
      'New installation and repair options',
      'Respectful work on occupied homes',
    ],
  },
  {
    slug: 'manassas',
    name: 'Manassas',
    intro: 'Manassas is within our service area for residential gutter installation. We help homeowners with seamless systems, guards, and downspout routing.',
    highlights: [
      'Service for Manassas and nearby communities',
      'Support for full replacements and upgrades',
      'Practical scheduling and clear pricing',
    ],
  },
  {
    slug: 'burke',
    name: 'Burke',
    intro: 'Burke homeowners can request gutter installation including seamless systems, guards, and maintenance. We extend reliable service across the Woodbridge region.',
    highlights: [
      'Coverage for Burke properties',
      'Range of gutter and downspout services',
      'Focus on durable, well-installed systems',
    ],
  },
];

export function getAreaBySlug(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}

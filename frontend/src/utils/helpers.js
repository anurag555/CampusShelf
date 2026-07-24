export const UNIVERSITY_EMAIL_DOMAIN = 'cs.du.ac.in';
export const UNIVERSITY_SHORT_NAME = 'DUCS';
export const UNIVERSITY_FULL_NAME =
  'Department of Computer Science, University of Delhi';

const CONDITIONS = {
  new: 'New',
  like_new: 'Like New',
  good: 'Good',
  fair: 'Fair',
  poor: 'Poor',
};

const TYPES = {
  book: 'Book',
  note: 'Notes',
  question_paper: 'Question Paper',
  giveaway: 'Giveaway',
};

export function formatPrice(price) {
  if (!price) return 'Free';
  return `₹${price}`;
}

export function formatCondition(c) {
  return CONDITIONS[c] || c;
}

export function formatType(t) {
  return TYPES[t] || t;
}

export const MAJORS = ['Computer Science', 'Mathematics', 'Statistics'];

export const SEMESTERS = [1, 2, 3, 4];

export const CAMPUS_MEETUPS = [
  { name: 'University Gate', lat: 28.687853, lng: 77.206386 },
  { name: 'Departments Bridge', lat: 28.687959163448518, lng: 77.2070441589834 },
  { name: 'Canteen', lat: 28.687806437114595, lng: 77.20718317593878 },
  { name: 'Library (above Canteen)', lat: 28.687806437114595, lng: 77.20718317593878 },
];

export const CONDITION_OPTIONS = Object.entries(CONDITIONS).map(
  ([value, label]) => ({
    value,
    label,
  }),
);

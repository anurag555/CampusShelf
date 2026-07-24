import Item from '../models/Item.js';

const MAJOR_COURSES = {
  'Computer Science': ['CS101', 'CS201', 'CS301', 'CS401', 'MA101'],
  Mathematics: ['MA101', 'MA201', 'MA301', 'MA401', 'ST101'],
  Statistics: ['ST101', 'ST201', 'ST301', 'ST401', 'MA101'],
};

const SEMESTER_BOOST = {
  1: ['101'],
  2: ['102', '201'],
  3: ['201', '301'],
  4: ['301', '401'],
};

export async function getRecommendations(user) {
  const courses = MAJOR_COURSES[user.major] || [];
  const boosts = SEMESTER_BOOST[user.semester] || [];

  const query = {
    status: 'available',
    type: { $in: ['book', 'note', 'question_paper'] },
  };

  if (courses.length) {
    query.$or = [
      { courseCode: { $in: courses } },
      { tags: { $in: courses } },
    ];
  }

  const items = await Item.find(query)
    .populate('seller', 'name isVerified')
    .sort({ createdAt: -1 })
    .limit(30)
    .lean();

  return items
    .map((item) => {
      let score = 0;
      if (courses.includes(item.courseCode)) score += 3;
      if (boosts.some((b) => item.courseCode?.includes(b))) score += 2;
      if (item.type === 'book') score += 1;
      return { ...item, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 12);
}

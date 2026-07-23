const DB_KEY = 'mindflix_blog_posts';

/**
 * Saves a blog post object to the local JSON database (localStorage).
 * @param {Object} post 
 */
export const saveBlogPost = (post) => {
  const existingPosts = getBlogPosts();
  // Add a unique ID and timestamp if not present
  const newPost = {
    ...post,
    id: Date.now().toString(),
    createdAt: new Date().toISOString()
  };
  
  const updatedPosts = [newPost, ...existingPosts];
  localStorage.setItem(DB_KEY, JSON.stringify(updatedPosts));
  return newPost;
};

const DEFAULT_POSTS = [
  {
    id: 'seed_1',
    title: 'How We Reduced Regression Testing from 6 Hours to 30 Minutes',
    excerpt: 'Discover how implementing AI-driven test parallelization cut our release cycles drastically without compromising quality.',
    category: 'Performance',
    readTime: '6 min read',
    tags: ['Regression', 'AI', 'CI/CD'],
    createdAt: new Date().toISOString()
  }
];

/**
 * Retrieves all saved blog posts from the local JSON database.
 * @returns {Array} Array of blog post objects
 */
export const getBlogPosts = () => {
  const data = localStorage.getItem(DB_KEY);
  let posts = data ? JSON.parse(data) : [];
  
  // Deduplicate posts by ID just in case there are existing duplicates
  const uniquePosts = [];
  const seenIds = new Set();
  for (const post of posts) {
    if (!seenIds.has(post.id)) {
      uniquePosts.push(post);
      seenIds.add(post.id);
    }
  }
  posts = uniquePosts;
  
  // Seed the database exactly once
  const hasSeeded = localStorage.getItem('mindflix_db_seeded');
  if (!hasSeeded) {
    const newPosts = DEFAULT_POSTS.filter(dp => !posts.some(p => p.id === dp.id));
    posts = [...posts, ...newPosts];
    localStorage.setItem('mindflix_db_seeded', 'true');
    localStorage.setItem(DB_KEY, JSON.stringify(posts));
  }
  
  // Automatically remove blogs older than 2 years (2 years in milliseconds)
  const TWO_YEARS_MS = 2 * 365 * 24 * 60 * 60 * 1000;
  const now = Date.now();
  
  const validPosts = posts.filter(post => {
    if (!post.createdAt) return true; // Keep if no date is set
    const postDate = new Date(post.createdAt).getTime();
    return (now - postDate) <= TWO_YEARS_MS;
  });

  // Always sync to database if we changed anything (deduplication, seeding, or age filtering)
  if (validPosts.length !== data?.length) {
    localStorage.setItem(DB_KEY, JSON.stringify(validPosts));
  }
  
  return validPosts;
};

/**
 * Deletes a specific blog post by ID.
 * @param {string} id 
 * @returns {Array} Updated array of blog post objects
 */
export const deleteBlogPost = (id) => {
  const posts = getBlogPosts();
  const updatedPosts = posts.filter(post => post.id !== id);
  localStorage.setItem(DB_KEY, JSON.stringify(updatedPosts));
  return updatedPosts;
};

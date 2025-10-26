const Blog = require('../models/blog')

const initialBlogs = [
  {
    title: 'First blog',
    author: 'Alice',
    url: 'http://example1.com',
    likes: 5,
  },
  {
    title: 'Second blog',
    author: 'Bob',
    url: 'http://example2.com',
    likes: 3,
  },
]

const blogsInDb = async () => {
  const blogs = await Blog.find({})
  return blogs.map(blog => blog.toJSON())
}

module.exports = {
  initialBlogs,
  blogsInDb,
}

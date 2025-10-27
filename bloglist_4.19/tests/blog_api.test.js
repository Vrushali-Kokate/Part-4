const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')
const User = require('../models/user')

const api = supertest(app)

beforeEach(async () => {
  await Blog.deleteMany({})
  await User.deleteMany({})

  // Create a test user
  const user = new User({
    username: 'testuser',
    name: 'Test User',
    passwordHash: '$2b$10$T8QK4K8K8P6kXYz2tkdT6e8ZqE0cq2J08vH/jOCMRXulxdp2cGJYy' // hash of "password"
  })
  const savedUser = await user.save()

  // Create initial blogs
  const blogObjects = [
    {
      title: 'First blog',
      author: 'Author One',
      url: 'http://example.com/1',
      likes: 5,
      user: savedUser._id
    },
    {
      title: 'Second blog',
      author: 'Author Two',
      url: 'http://example.com/2',
      likes: 10,
      user: savedUser._id
    }
  ]

  const blogPromises = blogObjects.map(blog => new Blog(blog).save())
  await Promise.all(blogPromises)
})

test('blogs are returned as json and correct amount', async () => {
  const response = await api
    .get('/api/blogs')
    .expect(200)
    .expect('Content-Type', /application\/json/)

  expect(response.body).toHaveLength(2)
})

test('unique identifier property of blogs is named id', async () => {
  const response = await api.get('/api/blogs')
  const blogs = response.body
  blogs.forEach(blog => {
    expect(blog.id).toBeDefined()
  })
})

test('a valid blog can be added', async () => {
  const users = await User.find({})
  const userId = users[0]._id

  const newBlog = {
    title: 'New Blog Post',
    author: 'Someone',
    url: 'http://example.com/new',
    likes: 3,
    userId: userId
  }

  await api
    .post('/api/blogs')
    .send(newBlog)
    .expect(201)
    .expect('Content-Type', /application\/json/)

  const blogsAtEnd = await Blog.find({})
  expect(blogsAtEnd).toHaveLength(3)

  const titles = blogsAtEnd.map(b => b.title)
  expect(titles).toContain('New Blog Post')
})

test('if likes property is missing, defaults to 0', async () => {
  const users = await User.find({})
  const userId = users[0]._id

  const newBlog = {
    title: 'Blog Without Likes',
    author: 'No Likes',
    url: 'http://example.com/nolikes',
    userId: userId
  }

  const response = await api
    .post('/api/blogs')
    .send(newBlog)
    .expect(201)
    .expect('Content-Type', /application\/json/)

  expect(response.body.likes).toBe(0)
})

test('blog without title or url is not added', async () => {
  const users = await User.find({})
  const userId = users[0]._id

  const newBlog = {
    author: 'Invalid',
    likes: 5,
    userId: userId
  }

  await api.post('/api/blogs').send(newBlog).expect(400)

  const blogsAtEnd = await Blog.find({})
  expect(blogsAtEnd).toHaveLength(2)
})

afterAll(async () => {
  await mongoose.connection.close()
})

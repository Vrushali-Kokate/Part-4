const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')

const api = supertest(app)

const initialBlogs = [
  { title: 'First Blog', author: 'Author 1', url: 'http://example.com/1', likes: 5 },
  { title: 'Second Blog', author: 'Author 2', url: 'http://example.com/2', likes: 3 },
]

beforeEach(async () => {
  await Blog.deleteMany({})
  await Blog.insertMany(initialBlogs)
}, 10000) // timeout for slow DB

test('blogs are returned as JSON and correct amount', async () => {
  const response = await api.get('/api/blogs')
    .expect(200)
    .expect('Content-Type', /application\/json/)

  expect(response.body).toHaveLength(initialBlogs.length)
})

test('unique identifier property of blogs is named id', async () => {
  const response = await api.get('/api/blogs')
  const blogs = response.body
  blogs.forEach(blog => expect(blog.id).toBeDefined())
})

test('a valid blog can be added via POST', async () => {
  const newBlog = { title: 'New Blog', author: 'Author 3', url: 'http://example.com/3', likes: 7 }
  await api.post('/api/blogs')
    .send(newBlog)
    .expect(201)
    .expect('Content-Type', /application\/json/)

  const blogsAtEnd = await Blog.find({})
  expect(blogsAtEnd).toHaveLength(initialBlogs.length + 1)

  const titles = blogsAtEnd.map(b => b.title)
  expect(titles).toContain('New Blog')
})

test('if likes property is missing, it defaults to 0', async () => {
  const newBlog = { title: 'No Likes', author: 'Author 4', url: 'http://example.com/4' }
  const response = await api.post('/api/blogs')
    .send(newBlog)
    .expect(201)

  expect(response.body.likes).toBe(0)
})

test('blog without title or url is not added and returns 400', async () => {
  const newBlog = { author: 'Author 5', likes: 2 }
  await api.post('/api/blogs')
    .send(newBlog)
    .expect(400)
})

test('delete a blog succeeds with status 204', async () => {
  const blogsAtStart = await Blog.find({})
  const blogToDelete = blogsAtStart[0]

  await api.delete(`/api/blogs/${blogToDelete.id}`).expect(204)

  const blogsAtEnd = await Blog.find({})
  expect(blogsAtEnd).toHaveLength(initialBlogs.length - 1)

  const titles = blogsAtEnd.map(b => b.title)
  expect(titles).not.toContain(blogToDelete.title)
})

test('update likes of a blog', async () => {
  const blogsAtStart = await Blog.find({})
  const blogToUpdate = blogsAtStart[0]

  const updatedData = { likes: blogToUpdate.likes + 10 }

  const response = await api
    .put(`/api/blogs/${blogToUpdate.id}`)
    .send(updatedData)
    .expect(200)
    .expect('Content-Type', /application\/json/)

  expect(response.body.likes).toBe(blogToUpdate.likes + 10)

  const blogsAtEnd = await Blog.find({})
  const updatedBlog = blogsAtEnd.find(b => b.id === blogToUpdate.id)
  expect(updatedBlog.likes).toBe(blogToUpdate.likes + 10)
})


afterAll(async () => {
  await mongoose.connection.close()
})

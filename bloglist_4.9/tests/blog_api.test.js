const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')
const helper = require('./test_helper')

const api = supertest(app)

jest.setTimeout(20000)

beforeEach(async () => {
  await Blog.deleteMany({})
  await Blog.insertMany(helper.initialBlogs)
})

test('unique identifier property of blogs is named id', async () => {
  const response = await api.get('/api/blogs')

  response.body.forEach(blog => {
    expect(blog.id).toBeDefined()    // check that 'id' exists
    expect(blog._id).toBeUndefined() // '_id' should not exist
  })
})

afterAll(async () => {
  await mongoose.connection.close()
})

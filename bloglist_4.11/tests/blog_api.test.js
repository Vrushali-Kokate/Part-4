const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const api = supertest(app)   // 👈 defines api
const Blog = require('../models/blog')

test('if likes property is missing, it defaults to 0', async () => {
  const newBlog = {
    title: 'Blog with no likes field',
    author: 'No Likes Author',
    url: 'http://nolikes.com',
  }

  const response = await api
    .post('/api/blogs')
    .send(newBlog)
    .expect(201)
    .expect('Content-Type', /application\/json/)

  expect(response.body.likes).toBe(0)
})

afterAll(async () => {
  await mongoose.connection.close()
})

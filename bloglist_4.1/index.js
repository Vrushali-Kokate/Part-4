// // index.js
// require('dotenv').config()
// const express = require('express')
// const mongoose = require('mongoose')
// const cors = require('cors')

// const app = express()

// // Middleware
// app.use(cors())
// app.use(express.json())

// // Connect to MongoDB
// const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost/bloglist'
// mongoose
//   .connect(mongoUrl)
//   .then(() => console.log('Connected to MongoDB'))
//   .catch((error) => console.error('MongoDB connection error:', error))

// // Blog schema
// const blogSchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   author: String,
//   url: { type: String, required: true },
//   likes: { type: Number, default: 0 },
// })

// const Blog = mongoose.model('Blog', blogSchema)

// // Routes
// app.get('/api/blogs', async (req, res) => {
//   try {
//     const blogs = await Blog.find({})
//     res.json(blogs)
//   } catch (error) {
//     res.status(500).json({ error: 'Server error' })
//   }
// })

// app.post('/api/blogs', async (req, res) => {
//   try {
//     const blog = new Blog(req.body)
//     const savedBlog = await blog.save()
//     res.status(201).json(savedBlog)
//   } catch (error) {
//     res.status(400).json({ error: error.message })
//   }
// })

// // Start server
// const PORT = process.env.PORT || 3003
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`)
// })


require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

// Connect to MongoDB Atlas
const mongoUrl = process.env.MONGODB_URI
mongoose
  .connect(mongoUrl)
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch((error) => console.error('MongoDB connection error:', error))

// Blog schema
const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: String,
  url: { type: String, required: true },
  likes: { type: Number, default: 0 },
})

const Blog = mongoose.model('Blog', blogSchema)

// Routes
app.get('/api/blogs', async (req, res) => {
  try {
    const blogs = await Blog.find({})
    res.json(blogs)
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

app.post('/api/blogs', async (req, res) => {
  try {
    const blog = new Blog(req.body)
    const savedBlog = await blog.save()
    res.status(201).json(savedBlog)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

const PORT = process.env.PORT || 3003
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

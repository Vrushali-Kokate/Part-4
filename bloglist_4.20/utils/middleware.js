const jwt = require('jsonwebtoken')
const User = require('../models/user')

// --- TOKEN EXTRACTOR ---
const tokenExtractor = (request, response, next) => {
  const authorization = request.get('authorization')
  if (authorization && authorization.startsWith('Bearer ')) {
    request.token = authorization.replace('Bearer ', '')
  } else {
    request.token = null
  }
  next()
}

const userExtractor = async (request, response, next) => {
  const token = request.token
  if (!token) {
    request.user = null
    return next()
  }
  try {
    const decoded = jwt.verify(token, process.env.SECRET)
    if (!decoded.id) {
      return response.status(401).json({ error: 'token invalid' })
    }
    const user = await User.findById(decoded.id)
    request.user = user
    next()
  } catch (error) {
    return response.status(401).json({ error: 'token invalid' })
  }
}

module.exports = { tokenExtractor, userExtractor }

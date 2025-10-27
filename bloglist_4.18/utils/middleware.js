// utils/middleware.js
const jwt = require('jsonwebtoken')
const User = require('../models/user')

const tokenExtractor = (request, response, next) => {
  const auth = request.get('authorization')
  if (auth && auth.toLowerCase().startsWith('bearer ')) {
    request.token = auth.substring(7).trim()
  } else {
    request.token = null
  }
  next()
}

const userExtractor = async (request, response, next) => {
  const token = request.token

  if (!token) {
    // no token present — leave request.user undefined and continue
    request.user = null
    return next()
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET)
    if (!decoded || !decoded.id) {
      return response.status(401).json({ error: 'token invalid' })
    }
    const user = await User.findById(decoded.id)
    request.user = user
    next()
  } catch (err) {
    // Token verify threw an error (malformed, expired, etc.)
    return response.status(401).json({ error: 'token invalid' })
  }
}

module.exports = {
  tokenExtractor,
  userExtractor
}

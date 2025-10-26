const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')
describe('most blogs', () => {
  const listWithMultipleBlogs = [
    { _id: '1', title: 'Blog One', author: 'Author A', url: 'url1', likes: 2, __v: 0 },
    { _id: '2', title: 'Blog Two', author: 'Author B', url: 'url2', likes: 3, __v: 0 },
    { _id: '3', title: 'Blog Three', author: 'Author A', url: 'url3', likes: 1, __v: 0 },
    { _id: '4', title: 'Blog Four', author: 'Author C', url: 'url4', likes: 5, __v: 0 },
    { _id: '5', title: 'Blog Five', author: 'Author A', url: 'url5', likes: 0, __v: 0 }
  ]

  test('when list has multiple blogs, returns the author with most blogs', () => {
    const result = listHelper.mostBlogs(listWithMultipleBlogs)
    assert.deepStrictEqual(result, { author: 'Author A', blogs: 3 })
  })

  test('when list has only one blog, returns that author with 1 blog', () => {
    const listWithOneBlog = [{ _id: '1', title: 'Single Blog', author: 'Solo Author', url: 'url', likes: 5, __v: 0 }]
    const result = listHelper.mostBlogs(listWithOneBlog)
    assert.deepStrictEqual(result, { author: 'Solo Author', blogs: 1 })
  })

  test('when list is empty, returns null', () => {
    const result = listHelper.mostBlogs([])
    assert.strictEqual(result, null)
  })
})

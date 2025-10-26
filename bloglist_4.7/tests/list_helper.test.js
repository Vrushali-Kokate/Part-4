const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')
describe('most likes', () => {
  const listWithMultipleBlogs = [
    { _id: '1', title: 'A', author: 'Author X', url: 'url1', likes: 2, __v: 0 },
    { _id: '2', title: 'B', author: 'Author Y', url: 'url2', likes: 5, __v: 0 },
    { _id: '3', title: 'C', author: 'Author X', url: 'url3', likes: 3, __v: 0 },
    { _id: '4', title: 'D', author: 'Author Z', url: 'url4', likes: 1, __v: 0 }
  ]

  test('when list has multiple blogs, returns the author with most total likes', () => {
    const result = listHelper.mostLikes(listWithMultipleBlogs)
    assert.deepStrictEqual(result, { author: 'Author X', likes: 5 })
  })

  test('when list has only one blog, returns that author and likes', () => {
    const listWithOneBlog = [{ _id: '1', title: 'Single', author: 'Solo Author', url: 'url', likes: 7, __v: 0 }]
    const result = listHelper.mostLikes(listWithOneBlog)
    assert.deepStrictEqual(result, { author: 'Solo Author', likes: 7 })
  })

  test('when list is empty, returns null', () => {
    const result = listHelper.mostLikes([])
    assert.strictEqual(result, null)
  })
})

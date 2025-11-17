const express = require('express')
const cors = require('cors');
const fs = require('fs')
const path = require('path')
const app = express()

app.use(express.json())
app.use(cors());

const PORT = 3000
const DATA_DIR = path.join(__dirname, 'data')

// 데이터 디렉토리 생성
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR)
}

// 데이터 파일 관리
const dataFiles = {
  posts: path.join(DATA_DIR, 'posts.jsonl'),
  users: path.join(DATA_DIR, 'users.jsonl'),
  comments: path.join(DATA_DIR, 'comments.jsonl'),
  categories: path.join(DATA_DIR, 'categories.jsonl')
}

// 범용 데이터 읽기/쓰기 함수
function readData(filename) {
  if (!fs.existsSync(filename)) {
    return []
  }
  const data = fs.readFileSync(filename, 'utf8').trim()
  if (!data) {
    return []
  }
  return data.split('\n').map(line => JSON.parse(line))
}

function writeData(filename, items) {
  const data = items.map(item => JSON.stringify(item)).join('\n')
  fs.writeFileSync(filename, data)
}

// 페이지네이션, 정렬, 필터링 헬퍼
function paginateAndSort(items, query) {
  let result = [...items]

  // 정렬
  if (query._sort) {
    const sortField = query._sort
    const order = query._order === 'desc' ? -1 : 1
    result.sort((a, b) => {
      if (a[sortField] < b[sortField]) return -1 * order
      if (a[sortField] > b[sortField]) return 1 * order
      return 0
    })
  }

  // 페이지네이션
  const page = parseInt(query._page) || 1
  const limit = parseInt(query._limit) || 10
  const start = (page - 1) * limit
  const end = start + limit

  return {
    data: result.slice(start, end),
    total: result.length,
    page,
    limit,
    totalPages: Math.ceil(result.length / limit)
  }
}

// 유효성 검증 미들웨어
function validatePost(req, res, next) {
  const { title, content } = req.body
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' })
  }
  if (!content || content.trim() === '') {
    return res.status(400).json({ error: 'Content is required' })
  }
  next()
}

function validateUser(req, res, next) {
  const { username, email } = req.body
  if (!username || username.trim() === '') {
    return res.status(400).json({ error: 'Username is required' })
  }
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email is required' })
  }
  next()
}

function validateComment(req, res, next) {
  const { postId, content } = req.body
  if (!postId) {
    return res.status(400).json({ error: 'Post ID is required' })
  }
  if (!content || content.trim() === '') {
    return res.status(400).json({ error: 'Content is required' })
  }
  next()
}

// ============== POSTS API ==============

app.get('/posts', (req, res) => {
  let posts = readData(dataFiles.posts)

  // 검색
  if (req.query.q) {
    const searchTerm = req.query.q.toLowerCase()
    posts = posts.filter(p =>
      p.title.toLowerCase().includes(searchTerm) ||
      p.content.toLowerCase().includes(searchTerm)
    )
  }

  // 카테고리 필터
  if (req.query.categoryId) {
    posts = posts.filter(p => p.categoryId === req.query.categoryId)
  }

  // 작성자 필터
  if (req.query.userId) {
    posts = posts.filter(p => p.userId === req.query.userId)
  }

  const result = paginateAndSort(posts, req.query)
  res.json(result)
})

app.get('/posts/:id', (req, res) => {
  const posts = readData(dataFiles.posts)
  const post = posts.find(p => p.id === req.params.id)
  if (!post) {
    return res.status(404).json({ error: 'Post not found' })
  }
  res.json(post)
})

app.post('/posts', validatePost, (req, res) => {
  const posts = readData(dataFiles.posts)
  const newPost = {
    id: Date.now().toString(),
    title: req.body.title,
    content: req.body.content,
    userId: req.body.userId || '1',
    categoryId: req.body.categoryId || '1',
    views: 0,
    likes: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
  posts.push(newPost)
  writeData(dataFiles.posts, posts)
  res.status(201).json(newPost)
})

app.put('/posts/:id', validatePost, (req, res) => {
  const posts = readData(dataFiles.posts)
  const index = posts.findIndex(p => p.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'Post not found' })
  }
  posts[index] = {
    ...posts[index],
    title: req.body.title,
    content: req.body.content,
    categoryId: req.body.categoryId || posts[index].categoryId,
    updatedAt: new Date().toISOString()
  }
  writeData(dataFiles.posts, posts)
  res.json(posts[index])
})

app.patch('/posts/:id', (req, res) => {
  const posts = readData(dataFiles.posts)
  const index = posts.findIndex(p => p.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'Post not found' })
  }
  posts[index] = {
    ...posts[index],
    ...req.body,
    id: posts[index].id,
    createdAt: posts[index].createdAt,
    updatedAt: new Date().toISOString()
  }
  writeData(dataFiles.posts, posts)
  res.json(posts[index])
})

app.delete('/posts/:id', (req, res) => {
  const posts = readData(dataFiles.posts)
  const newPosts = posts.filter(p => p.id !== req.params.id)
  if (newPosts.length === posts.length) {
    return res.status(404).json({ error: 'Post not found' })
  }
  writeData(dataFiles.posts, newPosts)
  res.json({ success: true, message: 'Post deleted' })
})

// 조회수 증가
app.post('/posts/:id/view', (req, res) => {
  const posts = readData(dataFiles.posts)
  const index = posts.findIndex(p => p.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'Post not found' })
  }
  posts[index].views = (posts[index].views || 0) + 1
  writeData(dataFiles.posts, posts)
  res.json({ views: posts[index].views })
})

// 좋아요
app.post('/posts/:id/like', (req, res) => {
  const posts = readData(dataFiles.posts)
  const index = posts.findIndex(p => p.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'Post not found' })
  }
  posts[index].likes = (posts[index].likes || 0) + 1
  writeData(dataFiles.posts, posts)
  res.json({ likes: posts[index].likes })
})

// ============== USERS API ==============

app.get('/users', (req, res) => {
  const users = readData(dataFiles.users)
  const result = paginateAndSort(users, req.query)
  res.json(result)
})

app.get('/users/:id', (req, res) => {
  const users = readData(dataFiles.users)
  const user = users.find(u => u.id === req.params.id)
  if (!user) {
    return res.status(404).json({ error: 'User not found' })
  }
  res.json(user)
})

app.post('/users', validateUser, (req, res) => {
  const users = readData(dataFiles.users)

  // 중복 체크
  if (users.find(u => u.username === req.body.username)) {
    return res.status(409).json({ error: 'Username already exists' })
  }
  if (users.find(u => u.email === req.body.email)) {
    return res.status(409).json({ error: 'Email already exists' })
  }

  const newUser = {
    id: Date.now().toString(),
    username: req.body.username,
    email: req.body.email,
    name: req.body.name || '',
    bio: req.body.bio || '',
    avatar: req.body.avatar || '',
    createdAt: new Date().toISOString()
  }
  users.push(newUser)
  writeData(dataFiles.users, users)
  res.status(201).json(newUser)
})

app.put('/users/:id', validateUser, (req, res) => {
  const users = readData(dataFiles.users)
  const index = users.findIndex(u => u.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'User not found' })
  }
  users[index] = {
    ...users[index],
    username: req.body.username,
    email: req.body.email,
    name: req.body.name || users[index].name,
    bio: req.body.bio || users[index].bio,
    avatar: req.body.avatar || users[index].avatar
  }
  writeData(dataFiles.users, users)
  res.json(users[index])
})

app.delete('/users/:id', (req, res) => {
  const users = readData(dataFiles.users)
  const newUsers = users.filter(u => u.id !== req.params.id)
  if (newUsers.length === users.length) {
    return res.status(404).json({ error: 'User not found' })
  }
  writeData(dataFiles.users, newUsers)
  res.json({ success: true, message: 'User deleted' })
})

// ============== COMMENTS API ==============

app.get('/comments', (req, res) => {
  let comments = readData(dataFiles.comments)

  // 게시글별 댓글 필터
  if (req.query.postId) {
    comments = comments.filter(c => c.postId === req.query.postId)
  }

  const result = paginateAndSort(comments, req.query)
  res.json(result)
})

app.get('/comments/:id', (req, res) => {
  const comments = readData(dataFiles.comments)
  const comment = comments.find(c => c.id === req.params.id)
  if (!comment) {
    return res.status(404).json({ error: 'Comment not found' })
  }
  res.json(comment)
})

app.post('/comments', validateComment, (req, res) => {
  const comments = readData(dataFiles.comments)
  const newComment = {
    id: Date.now().toString(),
    postId: req.body.postId,
    userId: req.body.userId || '1',
    content: req.body.content,
    createdAt: new Date().toISOString()
  }
  comments.push(newComment)
  writeData(dataFiles.comments, comments)
  res.status(201).json(newComment)
})

app.put('/comments/:id', validateComment, (req, res) => {
  const comments = readData(dataFiles.comments)
  const index = comments.findIndex(c => c.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'Comment not found' })
  }
  comments[index] = {
    ...comments[index],
    content: req.body.content,
    updatedAt: new Date().toISOString()
  }
  writeData(dataFiles.comments, comments)
  res.json(comments[index])
})

app.delete('/comments/:id', (req, res) => {
  const comments = readData(dataFiles.comments)
  const newComments = comments.filter(c => c.id !== req.params.id)
  if (newComments.length === comments.length) {
    return res.status(404).json({ error: 'Comment not found' })
  }
  writeData(dataFiles.comments, newComments)
  res.json({ success: true, message: 'Comment deleted' })
})

// ============== CATEGORIES API ==============

app.get('/categories', (req, res) => {
  const categories = readData(dataFiles.categories)
  res.json(categories)
})

app.get('/categories/:id', (req, res) => {
  const categories = readData(dataFiles.categories)
  const category = categories.find(c => c.id === req.params.id)
  if (!category) {
    return res.status(404).json({ error: 'Category not found' })
  }
  res.json(category)
})

app.post('/categories', (req, res) => {
  const categories = readData(dataFiles.categories)
  const newCategory = {
    id: Date.now().toString(),
    name: req.body.name,
    description: req.body.description || '',
    createdAt: new Date().toISOString()
  }
  categories.push(newCategory)
  writeData(dataFiles.categories, categories)
  res.status(201).json(newCategory)
})

app.put('/categories/:id', (req, res) => {
  const categories = readData(dataFiles.categories)
  const index = categories.findIndex(c => c.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'Category not found' })
  }
  categories[index] = {
    ...categories[index],
    name: req.body.name,
    description: req.body.description || categories[index].description
  }
  writeData(dataFiles.categories, categories)
  res.json(categories[index])
})

app.delete('/categories/:id', (req, res) => {
  const categories = readData(dataFiles.categories)
  const newCategories = categories.filter(c => c.id !== req.params.id)
  if (newCategories.length === categories.length) {
    return res.status(404).json({ error: 'Category not found' })
  }
  writeData(dataFiles.categories, newCategories)
  res.json({ success: true, message: 'Category deleted' })
})

// ============== 통계 API ==============

app.get('/stats', (req, res) => {
  const posts = readData(dataFiles.posts)
  const users = readData(dataFiles.users)
  const comments = readData(dataFiles.comments)
  const categories = readData(dataFiles.categories)

  res.json({
    totalPosts: posts.length,
    totalUsers: users.length,
    totalComments: comments.length,
    totalCategories: categories.length,
    totalViews: posts.reduce((sum, p) => sum + (p.views || 0), 0),
    totalLikes: posts.reduce((sum, p) => sum + (p.likes || 0), 0)
  })
})

// ============== 루트 엔드포인트 ==============

app.get('/', (req, res) => {
  res.json({
    message: 'BoardRest API Server',
    version: '1.0.0',
    endpoints: {
      posts: '/posts',
      users: '/users',
      comments: '/comments',
      categories: '/categories',
      stats: '/stats'
    },
    features: {
      pagination: '?_page=1&_limit=10',
      sorting: '?_sort=createdAt&_order=desc',
      search: '?q=keyword',
      filter: '?userId=1&categoryId=2'
    }
  })
})

// 404 핸들러
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' })
})

// 에러 핸들러
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(PORT, () => {
  console.log(`🚀 BoardRest API Server running on http://localhost:${PORT}`)
  console.log(`📚 API Documentation: http://localhost:${PORT}/`)
})

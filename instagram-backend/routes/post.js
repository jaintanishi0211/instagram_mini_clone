const router = require('express').Router();
const Post = require('../models/Post');
const User = require('../models/User');
const auth = require('../middleware/authMiddleware');


router.post('/', auth, async (req, res) => {
const post = new Post({ user: req.userId, ...req.body });
await post.save();
res.json(post);
});


router.post('/like/:id', auth, async (req, res) => {
const post = await Post.findById(req.params.id);
post.likes.push(req.userId);
await post.save();
res.json({ message: 'Liked' });
});


router.post('/comment/:id', auth, async (req, res) => {
const post = await Post.findById(req.params.id);
post.comments.push({ user: req.userId, text: req.body.text });
await post.save();
res.json({ message: 'Comment added' });
});


router.get('/feed', auth, async (req, res) => {
const user = await User.findById(req.userId);
const posts = await Post.find({ user: { $in: user.following } }).populate('user');
res.json(posts);
});


module.exports = router;
const router = require('express').Router();
const User = require('../models/User');
const auth = require('../middleware/authMiddleware');


router.post('/follow/:id', auth, async (req, res) => {
const me = await User.findById(req.userId);
const other = await User.findById(req.params.id);


me.following.push(other._id);
other.followers.push(me._id);


await me.save();
await other.save();


res.json({ message: 'Followed' });
});


module.exports = router;
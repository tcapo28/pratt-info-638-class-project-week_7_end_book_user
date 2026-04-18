const express = require('express');
const router = express.Router();
const Comment = require('../models/comment');


router.get('/form', async (req, res, next) => {
  res.render('comments/form', { title: 'BookedIn || Comments' });
});

router.get('/edit', async (req, res, next) => {
  let commentId = req.query.id;
  let comment = Comment.get(commentId);
  res.render('comments/form', { title: 'BookedIn || Comments', comment: comment });
});

router.post('/upsert', async (req, res, next) => {
  console.log('body: ' + JSON.stringify(req.body));
  Comment.upsert(req.body);
});


module.exports = router;
const express = require('express');
const router = express.Router();
const Comment = require('../models/comment');

router.get('/', function(req, res, next) {
  const comments = Comment.AllForBook
  res.render('comments/index', {title: 'BookedIn || Comments', comments: comments});
});

router.get('/form', async (req, res, next) => {
  res.render('comments/form', { title: 'BookedIn || Comments' });
});

router.get('/edit', async (req, res, next) => {
  let commentIndex = req.query.id;
  let comment = Comment.get(commentIndex);
  res.render('comment/form', { title: 'BookedIn || Comments', comment: comment });
});

router.post('/upsert', async (req, res, next) => {
  console.log('body: ' + JSON.stringify(req.body));
  Comment.upsert(req.body);
});


module.exports = router;
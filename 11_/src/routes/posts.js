import _ from "lodash";
import generatePosts from "../utils.js";

export default (app) => {
  const posts = generatePosts();

  // BEGIN (write your solution here)
  app.get('/posts/:id', (req, res) => {
    const post = posts.find(({ id }) => String(id) === req.params.id);

    if (!post) {
      return res.code(404).send('Page not found');
    }

    return res.view('src/views/posts/show.pug', { post });
  });

  app.get('/posts', (req, res) => {
    const perPage = 5;
    const requestedPage = Number.parseInt(req.query.page, 10) || 1;
    const page = Math.max(1, requestedPage);

    const start = (page - 1) * perPage;
    const paginatedPosts = posts.slice(start, start + perPage);

    const previousPage = Math.max(1, page - 1);
    const nextPage = page + 1;

    return res.view('src/views/posts/index.pug', {
      posts: paginatedPosts,
      previousPage,
      nextPage,
      page,
    });
  });
  // END
};

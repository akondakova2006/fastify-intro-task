import generateId from "../utils.js";

export default (app) => {
  const posts = [];

  app.get("/posts/new", (req, res) => res.view("src/views/posts/new"));

  app.get("/posts/:id", (req, res) => {
    const post = posts.find(({ id }) => id === req.params.id);

    if (!post) {
      res.status(404).send("Post not found");
      return;
    }
    res.view("src/views/posts/show", { post });
  });

  // BEGIN (write your solution here)
  app.get("/posts", (req, res) => {
    const success = req.flash("success");
    const error = req.flash("error");

    return res.view("src/views/posts/index", {
      posts,
      success,
      error,
    });
  });

  app.post("/posts", (req, res) => {
    const { title, body } = req.body;

    if (!title || title.trim().length < 2) {
      req.flash("error", "Ошибка создания поста!");
      return res.redirect("/posts");
    }

    const post = {
      title,
      body,
      id: generateId(),
    };

    posts.push(post);

    req.flash("success", "Пост был успешно создан!");

    return res.redirect("/posts");
  });
  // END
};

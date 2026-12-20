import generateUsers, { decrypt } from "../utils.js";

export default (app) => {
  const users = generateUsers();

  // BEGIN (write your solution here)
  app.get("/sessions/new", (req, res) => {
    return res.view("src/views/sessions/new");
  });

  app.post("/sessions", (req, res) => {
    const { username, password } = req.body;

    const user = users.find(
      (item) => item.username === username && decrypt(item.password) === password,
    );

    if (!user) {
      return res.view("src/views/sessions/new", {
        error: "Wrong username or password",
      });
    }

    req.session.username = user.username;

    return res.redirect("/");
  });

  app.post("/sessions/delete", (req, res) => {
    req.session.destroy();
    return res.redirect("/");
  });
  // END
};

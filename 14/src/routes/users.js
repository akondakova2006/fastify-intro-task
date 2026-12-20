import { generateToken, buildIdGenerator } from "../utils.js";

export default (app) => {
  const users = [];

  const generateId = buildIdGenerator();

  app.get("/users/new", (req, res) => res.view("src/views/users/new"));

  // BEGIN (write your solution here)
   app.post("/users", (req, res) => {
    const { firstName, lastName, email } = req.body;

    const user = {
      id: generateId(),
      firstName,
      lastName,
      email,
    };

    users.push(user);

    const token = generateToken();

    res.setCookie("token", token);

    user.token = token;

    return res.redirect(`/users/${user.id}`);
  });

  app.get("/users/:id", (req, res) => {
    const user = users.find(({ id }) => id === req.params.id);

    if (!user || req.cookies.token !== user.token) {
      return res.send("User not found");
    }

    return res.view("src/views/users/show", { user });
  });
  // END
};

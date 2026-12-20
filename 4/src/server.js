import fastify from "fastify";
import getCompanies from "./utils.js";

export default () => {
  const app = fastify();

  const companies = getCompanies();

  // BEGIN (write your solution here)
app.get("/companies/:id", async (request, reply) => {
  const { id } = request.params;

  const company = companies.find((company) => company.id === id);

  if (!company) {
    reply.code(404);
    return "Company not found";
  }

  return company;
});
  // END

  return app;
};

import { graphqlHTTP } from "express-graphql";
import { schema } from "./schema/Schema";
import express from "express";
import cors from "cors";
import { root } from "./resolvers/resolvers";
const app = express();
app.use(cors());
app.use(
  "/graphql",
  graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true,
  })
);

export default app;

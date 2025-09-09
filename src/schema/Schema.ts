import { buildSchema } from "graphql";

export const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    email: String!
    phone: String!
    mode: String!
    password: String!
    videoAccess: Boolean!
  }

  input RegisterUserInput {
    name: String!
    email: String!
    phone: String!
    mode: String!
    password: String!
  }

  type Query {
    users: [User]
  }

  type Mutation {
    registerUser(input: RegisterUserInput): User!
  }
`);

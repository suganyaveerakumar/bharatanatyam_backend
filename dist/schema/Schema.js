"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schema = void 0;
const graphql_1 = require("graphql");
exports.schema = (0, graphql_1.buildSchema)(`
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

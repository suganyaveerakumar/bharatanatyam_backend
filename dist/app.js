"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_graphql_1 = require("express-graphql");
const Schema_1 = require("./schema/Schema");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const resolvers_1 = require("./resolvers/resolvers");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use("/graphql", (0, express_graphql_1.graphqlHTTP)({
    schema: Schema_1.schema,
    rootValue: resolvers_1.root,
    graphiql: true,
}));
exports.default = app;

import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { ApolloServer } from "@apollo/server";
import { NextRequest } from "next/server";
import { gql } from "graphql-tag";
import {
  createUser,
  loginUser,
  updateUserProfile,
  updateUserRole,
} from "./resolver/user";
import { getUserFromCookies } from "@/service/helper";

const typeDefs = gql`
  type Query {
    loginUser(userCred: String!, password: String!): Boolean
    currentUser: User
  }
  type Mutation {
    createUser(
      name: String!
      email: String!
      username: String!
      password: String!
    ): User
    updateUserRole(userId: String!, role: String!): Boolean
    updateUserProfile(
      userId: String!
      name: String
      email: String
      username: String
      avatar: String
    ): Boolean
  }

  type User {
    name: String
    email: String
    username: String
    password: String
    role: String
    avatar: String
  }
`;

const resolvers = {
  Query: {
    loginUser,
    currentUser: getUserFromCookies,
  },
  Mutation: {
    createUser,
    updateUserRole,
    updateUserProfile,
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const handler = startServerAndCreateNextHandler<NextRequest>(server, {
  context: async (req) => ({ req }),
});

export { handler as GET, handler as POST };

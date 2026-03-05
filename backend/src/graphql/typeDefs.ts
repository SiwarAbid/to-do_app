import { gql } from 'graphql-tag';

const typeDefs = gql`
  scalar DateTime

  type Todo {
    id: ID!
    title: String!
    description: String
    completed: Boolean!
    created_at: DateTime!
    updated_at: DateTime!
  }

  input TodoInput {
    title: String!
    description: String
  }

  input TodoUpdateInput {
    title: String
    description: String
    completed: Boolean
  }

  type Query {
    todos: [Todo!]!
    todo(id: ID!): Todo
  }

  type Mutation {
    createTodo(input: TodoInput!): Todo!
    updateTodo(id: ID!, input: TodoUpdateInput!): Todo
    deleteTodo(id: ID!): Boolean!
    deleteCompletedTodos: Boolean!
  }
`;

export default typeDefs;

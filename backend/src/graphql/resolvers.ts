import Todo from '../models/Todo'; // importer le modèle directement

const resolvers = {
  Query: {
    todos: async () => {
      return await Todo.findAll();
    },
    todo: async (_: any, { id }: { id: string }) => {
      return await Todo.findByPk(id);
    },
  },

  Mutation: {
    createTodo: async (
      _: any,
      { input }: { input: { title: string; description?: string } }
    ) => {
      return await Todo.create({
        title: input.title,
        description: input.description,
        completed: false,
      });
    },

    updateTodo: async (
      _: any,
      {
        id,
        input,
      }: {
        id: string;
        input: {
          title?: string;
          description?: string;
          completed?: boolean;
        };
      }
    ) => {
      const todo = await Todo.findByPk(id);
      if (!todo) {
        throw new Error('Todo not found');
      }
      return await todo.update(input);
    },

    deleteTodo: async (_: any, { id }: { id: string }) => {
      const todo = await Todo.findByPk(id);
      if (!todo) {
        return false;
      }
      await todo.destroy();
      return true;
    },

    toggleTodo: async (_: any, { id }: { id: string }) => {
      const todo = await Todo.findByPk(id);
      if (!todo) {
        throw new Error('Todo not found');
      }
      return await todo.update({ completed: !todo.completed });
    },
  },
};

export default resolvers;

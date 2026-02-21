import 'react-router';
import { createRequestHandler } from '@react-router/express';
import express from 'express';
import { createContext, RouterContextProvider } from 'react-router';
import bot from './bot';
import type { LoadContext } from './types';

export const loadContext = createContext<LoadContext>();

export const app = express();

app.use(
  createRequestHandler({
    build: () => import('virtual:react-router/server-build'),
    getLoadContext: async () => {
      const context = new RouterContextProvider();

      context.set(loadContext, { bot });

      return context;
    },
  }),
);

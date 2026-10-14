import { createLogger } from "redux-logger";

const isTestEnv = typeof import.meta !== 'undefined' && (import.meta.env.NODE_ENV === 'test' || import.meta.env.VITEST === 'true');

export const loggerMiddleware = createLogger({
  duration: true,
  timestamp: false,
  collapsed: true,
  colors: {
    title: () => '#139BFE',
    prevState: () => '#1C5FAF',
    action: () => '#149945',
    nextState: () => '#A47104',
    error: () => '#FF0005',
  },
  predicate: () => !!globalThis.window && !isTestEnv,
})
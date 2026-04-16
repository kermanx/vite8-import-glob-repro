/// <reference types="vite/client" />

import.meta.glob('../external/*.ts', {
  eager: true,
  base: '/',
});

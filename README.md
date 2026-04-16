# Repro

1. `cd app`
2. `pnpm install`
3. `pnpm run dev` --> Works fine, styles are applied
4. `pnpm run build` or `pnpm run build:rolldown` --> Error:

    ```
    [UNRESOLVED_IMPORT] Error: Could not resolve '../external/x.ts' in src/main.ts
      ╭─[ src/main.ts:1:38 ]
      │
    1 │ import * as __import_glob__0_0_ from "../external/x.ts";/* #__PURE__ */ Object.assign({"../external/x.ts": __import_glob__0_0_
      │                                      ─────────┬────────  
      │                                               ╰────────── Module not found.
      │ 
      │ Help: 'src/main.ts' is imported by the following path:
      │         - src/main.ts
      │         - index.html
    ───╯
    ```

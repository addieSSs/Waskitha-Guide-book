npm run build
>>

> waskitha@0.0.0 build
> next build

▲ Next.js 16.1.1 (Turbopack)

[MDX] generated files in 27.1798ms
  Creating an optimized production build ...
✓ Compiled successfully in 3.3s
  Running TypeScript  ...Failed to compile.

./app/Waskitha/layout.tsx:10:7
Type error: Type '{ children: ReactNode; className: string; themeSwitch?: { enabled?: boolean | undefined; component?: ReactNode; mode?: "light-dark" | "light-dark-system" | undefined; } | undefined; ... 5 more ...; tree: Root; }' is not assignable to type 'IntrinsicAttributes & DocsLayoutProps'.
  Property 'className' does not exist on type 'IntrinsicAttributes & DocsLayoutProps'.

   8 |       tree={source.getPageTree()}
   9 |       {...baseOptions()}
> 10 |       className="bg-gradient-to-br from-[#f0f9fd] to-[#e6f4fc]"
     |       ^
  11 |     >
  12 |       {children}
  13 |     </DocsLayout>
Next.js build worker exited with code: 1 and signal: null


when i tried to npm run build
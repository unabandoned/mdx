# mdx-react

> **This is the `unabandoned` fork.** Upstream `@mdx-js/react` has not released since 3.1.1 (August 2025).
> This fork is published as
> [`@unabandoned/mdx-react`](https://www.npmjs.com/package/@unabandoned/mdx-react). To switch without
> touching your code, alias it:
>
> ```bash
> npm install @mdx-js/react@npm:@unabandoned/mdx-react
> ```
>
> What changed since 3.1.1:
>
> - It has no dependencies. The `MDXComponents` type is now exported from here, not from `@types/mdx`.
> - It needs React 16.8 and Node 22.12 or later.
>
> This repository holds only the React package. For the MDX compiler and its integrations, use
> [`mdx-js/mdx`](https://github.com/mdx-js/mdx), which is still released.
>
> Report problems with the fork [here](https://github.com/unabandoned/mdx/issues), not upstream.

React context for MDX.

## What is this?

This package is a *context* based components provider for combining React with
MDX.

## When should I use this?

This package is **not needed** for MDX to work with React.
See [¶ MDX provider in § Using MDX][use-provider] for when and how to use an MDX
provider.

If you use Next.js, **do not use this**.
Add an `mdx-components.tsx` (in `src/` or `/`) file instead.
See [Configuring MDX on `nextjs.org`][next-configuring-mdx] for more info.

## Install

This package is [ESM only][esm]. Node 22.12 and later can also `require` it.

```sh
npm install @mdx-js/react@npm:@unabandoned/mdx-react
```

## Use

```tsx
/**
 * @import {MDXComponents} from '@mdx-js/react'
 */

import {MDXProvider} from '@mdx-js/react'
import Post from './post.mdx'
// ^-- Assumes an integration is used to compile MDX to JS, such as
// `@mdx-js/esbuild`, `@mdx-js/loader`, `@mdx-js/node-loader`, or
// `@mdx-js/rollup`, and that it is configured with
// `options.providerImportSource: '@mdx-js/react'`.

/** @type {MDXComponents} */
const components = {
  em(properties) {
    return <i {...properties} />
  }
}

console.log(
  <MDXProvider components={components}>
    <Post />
  </MDXProvider>
)
```

> 👉 **Note**: you don’t have to use `MDXProvider` and can pass components
> directly:
>
> ```diff
> -<MDXProvider components={components}>
> -  <Post />
> -</MDXProvider>
> +<Post components={components} />
> ```

See [¶ React in § Getting started][start-react] for how to get started with MDX
and React.
See [¶ MDX provider in § Using MDX][use-provider] for how to use an MDX
provider.

## API

This package exports the identifiers [`MDXProvider`][api-mdx-provider] and
[`useMDXComponents`][api-use-mdx-components].
There is no default export.

### `MDXProvider(properties?)`

Provider for MDX context.

###### Parameters

* `properties` ([`Props`][api-props])
  — configuration

##### Returns

Element (`ReactElement`).

### `useMDXComponents(components?)`

Get current components from the MDX Context.

###### Parameters

* `components` (`MDXComponents`
  or [`MergeComponents`][api-merge-components], optional)
  — additional components to use or a function that creates them

###### Returns

Current components (`MDXComponents`).

### `MergeComponents`

Custom merge function (TypeScript type).

###### Parameters

* `components` (`MDXComponents`)
  — current components from the context

###### Returns

Additional components (`MDXComponents`).

### `Props`

Configuration for `MDXProvider` (TypeScript type).

###### Fields

* `children` ([`ReactNode` from `react`][react-node],
  optional)
  — children
* `components` (`MDXComponents`
  or [`MergeComponents`][api-merge-components], optional)
  — additional components to use or a function that creates them
* `disableParentContext` (`boolean`, default: `false`)
  — turn off outer component context

## Types

This package is fully typed with [TypeScript][].
It exports the additional types `MDXComponents`,
[`MergeComponents`][api-merge-components] and [`Props`][api-props].
They need `@types/react` 18.2.8 or later.

To type the import of `.mdx` files, install `@types/mdx` in your project.

## License

[MIT](./LICENSE) © Compositor and [Vercel][]

[api-mdx-provider]: #mdxproviderproperties

[api-merge-components]: #mergecomponents

[api-props]: #props

[api-use-mdx-components]: #usemdxcomponentscomponents

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[next-configuring-mdx]: https://nextjs.org/docs/pages/building-your-application/configuring/mdx

[react-node]: https://github.com/DefinitelyTyped/DefinitelyTyped/blob/HEAD/types/react/index.d.ts#L244

[start-react]: https://mdxjs.com/getting-started/#react

[typescript]: https://www.typescriptlang.org

[use-provider]: https://mdxjs.com/docs/using-mdx/#mdx-provider

[vercel]: https://vercel.com

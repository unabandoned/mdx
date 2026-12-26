import assert from 'node:assert/strict'
import {test} from 'node:test'
import {createElement as h, Fragment} from 'react'
import {renderToString} from 'react-dom/server'
import * as api from '../src/index.js'

const {MDXProvider, useMDXComponents} = api

const colored = (name, color) => (properties) =>
  h(name, {style: {color}, ...properties})

// What the MDX compiler (`@mdx-js/mdx` 3, with `useMDXComponents` as its
// provider) produces for a document of plain headings, written by hand: the
// compiler is unmaintained and brings a large tree that nothing else here uses.
const document = (...headings) => {
  const createMdxContent = (properties) => {
    const components = {
      ...Object.fromEntries(headings.map(([name]) => [name, name])),
      ...useMDXComponents(),
      ...properties.components
    }

    return h(
      Fragment,
      null,
      ...headings.flatMap(([name, text], index) => [
        ...(index === 0 ? [] : ['\n']),
        h(components[name], null, text)
      ])
    )
  }

  const MDXContent = (properties) => {
    const {wrapper: MDXLayout} = {
      ...useMDXComponents(),
      ...properties.components
    }

    return MDXLayout
      ? h(MDXLayout, properties, h(createMdxContent, properties))
      : createMdxContent(properties)
  }

  return h(MDXContent)
}

const hi = ['h1', 'hi']
const hello = ['h2', 'hello']

const provide = (properties, child) => h(MDXProvider, properties, child)

test('should expose the public api', () => {
  assert.deepEqual(Object.keys(api).sort(), ['MDXProvider', 'useMDXComponents'])
})

test('should support `components` with `MDXProvider`', () => {
  assert.equal(
    renderToString(
      provide(
        {components: {h1: colored('h1', 'tomato')}},
        document(hi)
      )
    ),
    '<h1 style="color:tomato">hi</h1>'
  )
})

test('should support `wrapper` in `components`', () => {
  const wrapper = (properties) => h('div', {id: 'layout', ...properties})

  assert.equal(
    renderToString(provide({components: {wrapper}}, document(hi))),
    '<div id="layout"><h1>hi</h1></div>'
  )
})

test('should combine components in nested `MDXProvider`s', () => {
  assert.equal(
    renderToString(
      provide(
        {
          components: {
            h1: colored('h1', 'tomato'),
            h2: colored('h2', 'rebeccapurple')
          }
        },
        provide(
          {components: {h2: colored('h2', 'papayawhip')}},
          document(hi, hello)
        )
      )
    ),
    '<h1 style="color:tomato">hi</h1>\n<h2 style="color:papayawhip">hello</h2>'
  )
})

test('should support components as a function', () => {
  const given = []
  const outer = {
    h1: colored('h1', 'tomato'),
    h2: colored('h2', 'rebeccapurple')
  }
  const components = (current) => {
    given.push(current)
    return {h2: colored('h2', 'papayawhip')}
  }

  assert.equal(
    renderToString(
      provide(
        {components: outer},
        provide({components}, document(hi, hello))
      )
    ),
    '<h1>hi</h1>\n<h2 style="color:papayawhip">hello</h2>'
  )
  assert.deepEqual(given, [outer])
})

test('should support a `disableParentContext` prop (sandbox)', () => {
  assert.equal(
    renderToString(
      provide(
        {components: {h1: colored('h1', 'tomato')}},
        provide({disableParentContext: true}, document(hi))
      )
    ),
    '<h1>hi</h1>'
  )
})

test('should support `disableParentContext` with `components`', () => {
  assert.equal(
    renderToString(
      provide(
        {components: {h1: colored('h1', 'tomato')}},
        provide(
          {
            disableParentContext: true,
            components: {h2: colored('h2', 'papayawhip')}
          },
          document(hi, hello)
        )
      )
    ),
    '<h1>hi</h1>\n<h2 style="color:papayawhip">hello</h2>'
  )
})

test('should support `disableParentContext` with `components` as a function', () => {
  const given = []
  const components = (current) => {
    given.push(current)
    return {h2: colored('h2', 'papayawhip')}
  }

  assert.equal(
    renderToString(
      provide(
        {components: {h1: colored('h1', 'tomato')}},
        provide(
          {disableParentContext: true, components},
          document(hi, hello)
        )
      )
    ),
    '<h1>hi</h1>\n<h2 style="color:papayawhip">hello</h2>'
  )
  assert.deepEqual(given, [{}])
})

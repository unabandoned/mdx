import assert from 'node:assert/strict'
import {test} from 'node:test'
import {evaluate} from '@mdx-js/mdx'
import {createElement as h} from 'react'
import * as runtime from 'react/jsx-runtime'
import {renderToString} from 'react-dom/server'
import * as api from '../src/index.js'

const {MDXProvider, useMDXComponents} = api

const colored = (name, color) => (properties) =>
  h(name, {style: {color}, ...properties})

const compile = async (source) => {
  const {default: Content} = await evaluate(source, {
    ...runtime,
    useMDXComponents
  })
  return h(Content)
}

const provide = (properties, child) => h(MDXProvider, properties, child)

test('should expose the public api', () => {
  assert.deepEqual(Object.keys(api).sort(), ['MDXProvider', 'useMDXComponents'])
})

test('should support `components` with `MDXProvider`', async () => {
  assert.equal(
    renderToString(
      provide(
        {components: {h1: colored('h1', 'tomato')}},
        await compile('# hi')
      )
    ),
    '<h1 style="color:tomato">hi</h1>'
  )
})

test('should support `wrapper` in `components`', async () => {
  const wrapper = (properties) => h('div', {id: 'layout', ...properties})

  assert.equal(
    renderToString(provide({components: {wrapper}}, await compile('# hi'))),
    '<div id="layout"><h1>hi</h1></div>'
  )
})

test('should combine components in nested `MDXProvider`s', async () => {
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
          await compile('# hi\n## hello')
        )
      )
    ),
    '<h1 style="color:tomato">hi</h1>\n<h2 style="color:papayawhip">hello</h2>'
  )
})

test('should support components as a function', async () => {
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
        provide({components}, await compile('# hi\n## hello'))
      )
    ),
    '<h1>hi</h1>\n<h2 style="color:papayawhip">hello</h2>'
  )
  assert.deepEqual(given, [outer])
})

test('should support a `disableParentContext` prop (sandbox)', async () => {
  assert.equal(
    renderToString(
      provide(
        {components: {h1: colored('h1', 'tomato')}},
        provide({disableParentContext: true}, await compile('# hi'))
      )
    ),
    '<h1>hi</h1>'
  )
})

test('should support `disableParentContext` with `components`', async () => {
  assert.equal(
    renderToString(
      provide(
        {components: {h1: colored('h1', 'tomato')}},
        provide(
          {
            disableParentContext: true,
            components: {h2: colored('h2', 'papayawhip')}
          },
          await compile('# hi\n## hello')
        )
      )
    ),
    '<h1>hi</h1>\n<h2 style="color:papayawhip">hello</h2>'
  )
})

test('should support `disableParentContext` with `components` as a function', async () => {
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
          await compile('# hi\n## hello')
        )
      )
    ),
    '<h1>hi</h1>\n<h2 style="color:papayawhip">hello</h2>'
  )
  assert.deepEqual(given, [{}])
})

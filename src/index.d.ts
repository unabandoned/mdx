import type {JSX, ReactElement, ReactNode} from 'react'

type FunctionElement = Extract<JSX.ElementType, (properties: any) => any>

type Component<Props> =
  | ((properties: Props) => ReturnType<FunctionElement>)
  | (new (properties: Props) => JSX.ElementClass)
  | keyof JSX.IntrinsicElements

interface NestedMDXComponents {
  [key: string]: NestedMDXComponents | Component<any>
}

/**
 * Components to use, by the name of the element or component they replace.
 */
export type MDXComponents = NestedMDXComponents & {
  [Key in keyof JSX.IntrinsicElements]?: Component<JSX.IntrinsicElements[Key]>
} & {
  /**
   * If a wrapper component is defined, the MDX content will be wrapped inside of it.
   */
  wrapper?: Component<any>
}

/**
 * Custom merge function: gets the current components from the context and returns
 * the components to use.
 */
export type MergeComponents = (
  currentComponents: Readonly<MDXComponents>
) => MDXComponents

/**
 * Configuration for `MDXProvider`.
 */
export interface Props {
  children?: ReactNode | null | undefined
  /**
   * Additional components to use or a function that creates them.
   */
  components?: Readonly<MDXComponents> | MergeComponents | null | undefined
  /**
   * Turn off outer component context (default: `false`).
   */
  disableParentContext?: boolean | null | undefined
}

/**
 * Get current components from the MDX Context.
 */
export function useMDXComponents(
  components?: Readonly<MDXComponents> | MergeComponents | null | undefined
): MDXComponents

/**
 * Provider for MDX context.
 */
export function MDXProvider(properties: Readonly<Props>): ReactElement

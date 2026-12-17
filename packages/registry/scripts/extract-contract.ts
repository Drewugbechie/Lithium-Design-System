import ts from 'typescript'
import type { ComponentContract } from '../src/schema.js'

const pascal = (id: string) => id.split('-').map((part) => part[0]?.toUpperCase() + part.slice(1)).join('')

function jsDoc(node: ts.Node) {
  const docs = ts.getJSDocCommentsAndTags(node).filter(ts.isJSDoc)
  const doc = docs[docs.length - 1]
  if (!doc) return {}
  const text = (value: string | ts.NodeArray<ts.JSDocComment> | undefined) =>
    typeof value === 'string' ? value : value?.map((part) => part.text).join('') ?? ''
  const description = text(doc.comment).replace(/\s+/g, ' ').trim()
  const defaultTag = doc.tags?.find((tag) => tag.tagName.text === 'default')
  const defaultValue = defaultTag ? text(defaultTag.comment).trim() : undefined
  return { ...(description ? { description } : {}), ...(defaultValue ? { defaultValue } : {}) }
}

function stringLiterals(node: ts.TypeNode | undefined): string[] | undefined {
  if (!node || !ts.isUnionTypeNode(node)) return undefined
  const values = node.types.map((member) => ts.isLiteralTypeNode(member) && ts.isStringLiteral(member.literal) ? member.literal.text : undefined)
  return values.every((value): value is string => value !== undefined) ? values : undefined
}

function isExported(node: ts.Node) {
  return ts.canHaveModifiers(node) && (ts.getModifiers(node) ?? []).some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)
}

/**
 * Reads a component source file and derives its public contract.
 * The `<Export>Props` interface is the single source of truth for props, defaults, descriptions and variants.
 */
export function extractContract(id: string, code: string, sourcePath: string, packageName = '@lithium/ui'): ComponentContract {
  const exportName = pascal(id)
  const file = ts.createSourceFile(sourcePath, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const propsInterface = file.statements.find((statement): statement is ts.InterfaceDeclaration =>
    ts.isInterfaceDeclaration(statement) && statement.name.text === `${exportName}Props`)
  if (!propsInterface) throw new Error(`${sourcePath} must export interface ${exportName}Props`)

  const exportedValues: string[] = []
  for (const statement of file.statements) {
    if (!isExported(statement)) continue
    if (ts.isFunctionDeclaration(statement) && statement.name) exportedValues.push(statement.name.text)
    if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        if (ts.isIdentifier(declaration.name) && /^[A-Z]/.test(declaration.name.text)) exportedValues.push(declaration.name.text)
      }
    }
  }
  if (!exportedValues.includes(exportName)) throw new Error(`${sourcePath} must export ${exportName}`)

  const props: ComponentContract['props'] = []
  const variants: ComponentContract['variants'] = []
  for (const member of propsInterface.members) {
    if (!ts.isPropertySignature(member) || !member.name) continue
    const name = ts.isStringLiteral(member.name) || ts.isIdentifier(member.name) ? member.name.text : member.name.getText(file)
    const type = member.type?.getText(file).replace(/\s+/g, ' ') ?? 'unknown'
    props.push({ name, type, required: !member.questionToken, ...jsDoc(member) })
    const values = stringLiterals(member.type)
    if (values) variants.push({ name, values })
  }

  const extendsClause = propsInterface.heritageClauses?.flatMap((clause) => clause.types.map((type) => type.getText(file))).join(', ')
  const parts = exportedValues.filter((name) => name !== exportName)
  const description = jsDoc(file.statements.find((statement) => {
    if (ts.isFunctionDeclaration(statement)) return statement.name?.text === exportName
    return ts.isVariableStatement(statement) && statement.declarationList.declarations.some((declaration) => ts.isIdentifier(declaration.name) && declaration.name.text === exportName)
  }) ?? file).description

  return {
    packageName,
    exportName,
    parts,
    importPath: packageName,
    importStatement: `import { ${[exportName, ...parts].sort().join(', ')} } from '${packageName}'`,
    clientComponent: /^['"]use client['"]/.test(code.trimStart()),
    ...(description ? { description } : {}),
    ...(extendsClause ? { extends: extendsClause } : {}),
    props,
    variants,
    sourcePath,
  }
}

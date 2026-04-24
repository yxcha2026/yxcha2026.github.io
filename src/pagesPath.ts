export function stripBasePath(pathname: string, basePath: string) {
  if (basePath === '/' || !pathname.startsWith(basePath)) {
    return pathname
  }

  return pathname.slice(basePath.length - 1)
}

export function deepGet<T>(
  obj: T,
  path: string,
  defaultValue?: any
): any {
  // Split the path into keys, supporting both 'a.b.c' and 'a[0].b'
  const keys = path
    .replace(/\[/g, '.')
    .replace(/\]/g, '')
    .split('.');

  let current: any = obj;

  for (const key of keys) {
    if (current === null || current === undefined || typeof current !== 'object') {
      return defaultValue;
    }
    current = current[key];
  }

  return current === undefined ? defaultValue : current;
}
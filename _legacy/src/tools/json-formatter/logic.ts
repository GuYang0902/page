/** JSON 工具逻辑：纯函数，与 UI 无关，可单独测试。 */
export function format(input: string, indent = 2): string {
  const parsed = JSON.parse(input);
  return JSON.stringify(parsed, null, indent);
}

export function minify(input: string): string {
  const parsed = JSON.parse(input);
  return JSON.stringify(parsed);
}

export function validate(input: string): { ok: boolean; message: string } {
  try {
    JSON.parse(input);
    return { ok: true, message: '✓ 合法 JSON' };
  } catch (e) {
    return { ok: false, message: `✗ ${(e as Error).message}` };
  }
}

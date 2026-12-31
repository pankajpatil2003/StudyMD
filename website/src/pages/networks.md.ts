import chapter from '../../../examples/networks.md?raw';

export function GET() {
  return new Response(chapter, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Content-Disposition': 'attachment; filename="networks.md"',
    },
  });
}

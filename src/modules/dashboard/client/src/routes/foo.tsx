import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_pathlesslayout/foo')({
  component: Foo,
});

function Foo() {
  return <div>Foo</div>;
}

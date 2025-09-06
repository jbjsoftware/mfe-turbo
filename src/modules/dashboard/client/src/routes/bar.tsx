import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_pathlesslayout/bar')({
  component: Bar,
});

function Bar() {
  return <div>Bar</div>;
}

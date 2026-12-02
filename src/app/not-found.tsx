import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

export default function NotFound() {
  return (
    <main className="not-found-shell">
      <Container className="not-found-content" width="content">
        <Text variant="label">404 · Lost in the world</Text>
        <Heading level={1} variant="section">
          This page isn’t here yet.
        </Heading>
        <Link href="/">Back to the beginning</Link>
      </Container>
    </main>
  );
}

import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Surface } from "@/components/ui/surface";
import { Text } from "@/components/ui/text";

export default function HomePage() {
  return (
    <main className="home-shell">
      <Container width="wide">
        <Surface aria-labelledby="wordmark" className="home-card" role="region">
          <Text className="home-eyebrow" variant="label">
            A personal world, in progress
          </Text>
          <Heading
            className="home-wordmark"
            id="wordmark"
            level={1}
            variant="display"
          >
            ghislain<span aria-hidden="true">.</span>
          </Heading>
          <Text className="home-tagline">
            I build what people use and feel.
          </Text>
          <Text className="home-status" variant="supporting">
            The world is taking shape.
          </Text>
        </Surface>
      </Container>
    </main>
  );
}

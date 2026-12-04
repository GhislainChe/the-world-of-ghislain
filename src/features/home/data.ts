import { HomeContentSchema, type HomeContent } from "@/features/home/schemas";

export const HOME_CONTENT: HomeContent = {
  hero: {
    wordmark: "ghislain",
    greeting: "Hey, I'm Ghislain Che.",
    tagline: "I build what people use and feel.",
    subtitle:
      "I write software, shape visual stories, and build digital products from Cameroon—focused on work that is useful in practice and memorable in person.",
    location: "Based in Cameroon",
    primaryCta: {
      label: "See what I've built",
      href: "/#work",
    },
    secondaryCta: {
      label: "Read my story",
      href: "/#story",
    },
    scrollHint: "Scroll to step inside",
  },
  about: {
    id: "story",
    eyebrow: "01 / THE HUMAN BEHIND IT ALL",
    heading: "So, who am I?",
    paragraphs: [
      "I'm Ndong Ghislain Che, a software engineer, creative builder, and storyteller based in Yaoundé, Cameroon. Most days I'm split between writing clean web systems, designing interfaces that feel calm and intentional, and thinking through how a product or story lands with a real person.",
      "For me, engineering and creativity have never lived in separate rooms. Code gives an idea structure and reliability; design, cinematography, and narrative give it warmth and emotion. Whether I'm building a web app, automating a messy workflow, or framing a film scene, I care about both how it works and how it feels.",
    ],
    cta: {
      label: "Explore my work",
      href: "/#work",
    },
    note: {
      id: "about-note",
      text: "Still figuring out how to fit everything I care about into one tidy bio. Turns out a whole world works better.",
      context: "Margin note — Story",
    },
  },
  work: {
    id: "work",
    eyebrow: "02 / THINGS I'VE BUILT",
    heading: "Things I've built.",
    intro:
      "Each project here started as a real itch—a friction I wanted to remove, a story I wanted to tell, or an idea I couldn't stop sketching until I built it.",
    projects: [
      {
        id: "accordly",
        slug: "accordly",
        title: "Accordly",
        category: "Software Product",
        status: "In development",
        tagline:
          "Digital agreements made clearer, calmer, and easier to follow.",
        story:
          "I started building Accordly because too many work agreements feel intimidating, scattered across chat threads, or buried in dense documents. My goal is a product where two people can align on scope, expectations, and terms without confusion.",
        role: "Founder, Product Designer & Software Engineer",
        highlights: [
          "Structured agreement flows designed for plain-language clarity",
          "Built with a focus on speed, readability, and trust",
        ],
        tags: ["Product", "TypeScript", "Web App", "UX"],
        featured: true,
      },
      {
        id: "be-wise-innovation",
        slug: "be-wise-innovation",
        title: "BE WISE INNOVATION",
        category: "Studio & Venture",
        status: "Live",
        tagline:
          "My technology and creative studio building digital products and visual identities.",
        story:
          "BE WISE INNOVATION is the home I created for combining software engineering, brand thinking, and creative production. It's where I collaborate on practical digital tools, web experiences, and visual direction that help ideas grow.",
        role: "Founder & Lead Builder",
        highlights: [
          "Bridges software engineering with visual identity and storytelling",
          "Incubates independent tools, experiments, and client-facing work",
        ],
        tags: ["Studio", "Engineering", "Brand", "Direction"],
        featured: true,
      },
      {
        id: "meet-my-crew",
        slug: "meet-my-crew",
        title: "Meet My Crew",
        category: "Creator Platform",
        status: "In development",
        tagline:
          "Helping creators connect with cinematographers, directors, and production collaborators.",
        story:
          "Working around film sets taught me how hard it can be to find the right creative collaborators when a project needs momentum. I'm shaping Meet My Crew to make discovering and teaming up with production talent straightforward.",
        role: "Creator & Full-Stack Builder",
        highlights: [
          "Focused on real production roles across film and visual media",
          "Designed around portfolio clarity and direct collaboration",
        ],
        tags: ["Film", "Community", "Platform", "Next.js"],
        featured: true,
      },
      {
        id: "be-wise-apparel",
        slug: "be-wise",
        title: "BE WISE",
        category: "Streetwear & Mindset",
        status: "Live",
        tagline: "Results Make No Noise. Wear the Mindset.",
        story:
          "BE WISE started as a personal reminder I wanted to wear—that quiet, consistent work speaks louder than hype. Translating that mindset into streetwear let me explore typography, garment direction, and culture beyond the screen.",
        role: "Creative Director & Founder",
        highlights: [
          "Built around two core statements: 'Results Make No Noise' and 'Wear the Mindset'",
          "Blends minimal visual identity with everyday wearable pieces",
        ],
        tags: ["Apparel", "Identity", "Creative Direction"],
        featured: false,
      },
      {
        id: "whatsapp-automation",
        slug: "whatsapp-automation",
        title: "WhatsApp Automation",
        category: "Workflow Tooling",
        status: "Live",
        tagline:
          "Practical automation removing repetitive coordination from everyday messaging.",
        story:
          "A lot of real coordination happens on WhatsApp, which also means a lot of repetitive manual follow-ups. I built automation workflows to handle routine responses and routing so people can spend time on actual conversations.",
        role: "Automation Engineer",
        highlights: [
          "Turns repetitive message handling into reliable, structured flows",
          "Built for real-world responsiveness without heavy overhead",
        ],
        tags: ["Automation", "Workflows", "Tooling"],
        featured: false,
      },
      {
        id: "nf-production-film",
        slug: "nf-production-film",
        title: "NF_PRODUCTION & Film Work",
        category: "Cinematography & Directing",
        status: "In production",
        tagline:
          "Visual storytelling through camera, rhythm, and character—including When The Fast Ends and 4 CHARACTERS.",
        story:
          "Filmmaking trained my eye for pacing, framing, and emotion in ways software alone never could. Through my work with NF_PRODUCTION and projects like When The Fast Ends and 4 CHARACTERS, I explore how light, sound, and silence carry a story.",
        role: "Director & Cinematographer",
        highlights: [
          "Projects include When The Fast Ends and 4 CHARACTERS",
          "Shapes how I think about motion, atmosphere, and timing on the web",
        ],
        tags: ["Filmmaking", "Cinematography", "Directing", "Storytelling"],
        featured: true,
      },
    ],
  },
  capabilities: {
    id: "capabilities",
    eyebrow: "03 / WHAT I DO",
    heading: "Yep, I do more than code.",
    intro:
      "I don't put myself in a single box because the best things I've made happened where engineering, design, and storytelling met.",
    pillars: [
      {
        number: "01",
        title: "I build.",
        summary:
          "Full-stack web applications, clean architectures, and dependable interfaces.",
        details: [
          "Next.js, React, TypeScript, and modern web standards",
          "Server-first rendering, accessible markup, and maintainable systems",
        ],
      },
      {
        number: "02",
        title: "I design.",
        summary:
          "Editorial layouts, visual identities, and interfaces that respect attention.",
        details: [
          "Typography-driven hierarchy and restrained color systems",
          "Responsive experiences that hold up from 320px screens to wide displays",
        ],
      },
      {
        number: "03",
        title: "I tell stories.",
        summary:
          "Cinematography, directing, and narrative framing that make ideas felt.",
        details: [
          "Visual pacing, atmosphere, and human-centered storytelling",
          "Bringing film sensibility into digital products",
        ],
      },
      {
        number: "04",
        title: "I simplify.",
        summary:
          "Turning messy workflows and unclear agreements into calm, usable tools.",
        details: [
          "Workflow automation and structured product thinking",
          "Cutting friction without stripping away personality",
        ],
      },
      {
        number: "05",
        title: "I experiment.",
        summary:
          "Testing interactive ideas, motion studies, and creative code in the open.",
        details: [
          "Interactive prototypes and purposeful micro-interactions",
          "Exploring 3D and spatial web concepts only when they add meaning",
        ],
      },
      {
        number: "06",
        title: "I dream big.",
        summary:
          "Building ventures and long-term creative ecosystems from Cameroon.",
        details: [
          "Independent products, studio culture, and community platforms",
          "Long-term ambition to create spaces where builders and creators thrive",
        ],
      },
    ],
  },
  journey: {
    id: "journey",
    eyebrow: "04 / HOW I GOT HERE",
    heading: "It's been quite a journey.",
    milestones: [
      {
        id: "curiosity",
        chapter: "Chapter 01",
        title: "Early curiosity",
        story:
          "Before I knew any formal frameworks, I loved taking ideas apart to see how they worked—sketching, tinkering, and wondering how digital things were actually put together.",
      },
      {
        id: "discovering-code",
        chapter: "Chapter 02",
        title: "Discovering code",
        story:
          "Writing my first real software showed me that logic could be creative. Suddenly a blank screen wasn't passive—it was a place where I could build tools people actually touch.",
      },
      {
        id: "design-and-film",
        chapter: "Chapter 03",
        title: "Creative design & filmmaking",
        story:
          "Picking up design and stepping behind the camera changed everything. Film taught me about light, timing, and empathy—lessons that immediately followed me back into my code.",
      },
      {
        id: "hnd-software-engineering",
        chapter: "Chapter 04",
        title: "2026 HND in Software Engineering",
        story:
          "Grounded my hands-on building with formal software engineering training, sharpening my foundations in architecture, problem-solving, and shipping reliable systems.",
      },
      {
        id: "building-be-wise",
        chapter: "Chapter 05",
        title: "Building BE WISE INNOVATION & present chapter",
        story:
          "Bringing everything together under one roof—building products like Accordly and Meet My Crew, directing creative work, and shaping this digital world.",
      },
    ],
    note: {
      id: "journey-note",
      text: "Every chapter taught me something the previous one couldn't—especially the ones that didn't go to plan.",
      context: "Margin note — Journey",
    },
  },
  playground: {
    id: "playground",
    eyebrow: "05 / THE PLAYGROUND",
    heading: "Wanna see something cool?",
    intro:
      "Not everything I build needs a business plan. Sometimes I just wanna see what happens.",
    experiments: [
      {
        id: "gravity-lab",
        title: "Gravity Lab",
        concept: "Tactile physics-inspired motion and playful weight studies.",
        status: "Concept queued",
      },
      {
        id: "particle-universe",
        title: "Particle Universe",
        concept: "Ambient starfields and responsive cursor-driven depth.",
        status: "Concept queued",
      },
      {
        id: "liquid-reality",
        title: "Liquid Reality",
        concept: "Organic shader surfaces that react softly to movement.",
        status: "Concept queued",
      },
      {
        id: "type-playground",
        title: "Type Playground",
        concept:
          "Expressive kinetic typography experiments with Space Grotesk.",
        status: "Concept queued",
      },
      {
        id: "my-3d-desk",
        title: "My 3D Desk",
        concept: "An interactive spatial peek into the tools on my desk.",
        status: "Concept queued",
      },
    ],
    cta: {
      label: "Talk about an experiment",
      href: "/#contact",
    },
  },
  now: {
    id: "now",
    eyebrow: "06 / RIGHT NOW",
    heading: "What I'm up to.",
    currentlyBuilding: [
      "Crafting The World of Ghislain from foundation to living story",
      "Advancing Accordly and Meet My Crew",
      "Growing BE WISE INNOVATION and ongoing film work",
    ],
    location: "Yaoundé, Cameroon",
    timeZone: "Africa/Douala",
    onMyMind:
      "How to build software that feels unmistakably human—fast, honest, and never generic.",
    currentChapter:
      "Turning years of scattered builds, scripts, and frames into one coherent body of work.",
    note: {
      id: "now-note",
      text: "Usually working late with good music on, refining one tiny detail nobody asked for—until they feel it.",
      context: "Margin note — Right Now",
    },
  },
  future: {
    id: "future",
    eyebrow: "07 / BIG DREAMS",
    heading: "I'm not done dreaming.",
    visionTitle: "Toward BE WISE PARK & a wider creative ecosystem",
    paragraphs: [
      "Everything I'm building right now—the software, the studio, the films, the streetwear—is practice for something larger. I want to help build spaces in Africa where engineers, filmmakers, designers, and curious builders have the tools and community to make world-class work without having to leave who they are behind.",
      "Long term, that ambition points toward BE WISE PARK: a future physical and digital innovation hub where technology, creative production, and real opportunity meet under one roof. It's a big dream—and I'm building toward it one honest project at a time.",
    ],
  },
  contact: {
    id: "contact",
    eyebrow: "08 / BEFORE YOU GO",
    heading: "Hey, let's build something cool.",
    invitation:
      "If something here resonated—whether you want to ship a product, collaborate on a visual story, or just swap ideas—I'd genuinely love to hear from you.",
    prompts: [
      "A project",
      "Job opportunity",
      "Collaboration",
      "Just saying hi",
    ],
    location: "Yaoundé, Cameroon",
    closingNote:
      "Thanks for spending a few minutes in my world. More chapters are on the way.",
  },
};

export function getHomeContent(): HomeContent {
  return HomeContentSchema.parse(HOME_CONTENT);
}

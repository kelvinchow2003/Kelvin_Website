export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  link: string;
  color: string;
  position: [number, number, number];
}

export const projects: Project[] = [
  {
    id: "deepsea-ai",
    title: "DeepSea AI",
    description: "A machine learning platform that predicts ocean current patterns using satellite data and neural networks.",
    tech: ["Python", "TensorFlow", "FastAPI", "React"],
    link: "#",
    color: "#00d4ff",
    position: [-3, 1.5, -2],
  },
  {
    id: "coral-net",
    title: "CoralNet",
    description: "Real-time coral reef health monitoring system using computer vision and IoT sensor networks.",
    tech: ["Next.js", "WebSockets", "PostgreSQL", "Docker"],
    link: "#",
    color: "#ff6b9d",
    position: [3, 0.5, -3],
  },
  {
    id: "tide-sync",
    title: "TideSync",
    description: "Cross-platform mobile app for surfers and divers providing hyper-local tidal and weather forecasting.",
    tech: ["React Native", "Node.js", "Redis", "AWS"],
    link: "#",
    color: "#a78bfa",
    position: [-1.5, -1, -4],
  },
  {
    id: "abyss-chain",
    title: "AbyssChain",
    description: "Decentralized platform for tokenizing ocean conservation efforts with transparent fund tracking.",
    tech: ["Solidity", "ethers.js", "Next.js", "IPFS"],
    link: "#",
    color: "#34d399",
    position: [2.5, 2, -5],
  },
];

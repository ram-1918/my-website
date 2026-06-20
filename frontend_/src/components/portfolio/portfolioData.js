import { Brain, Database, Workflow } from "lucide-react";
import credLogo from "../../icons/cred.png";
import goldmanLogo from "../../icons/gs.png";
import ciscoLogo from "../../icons/cisco.jpeg";
import vanguardLogo from "../../icons/vanguard.png";

export const profile = {
  name: "Ram Chandra",
  fullName: "Ram Chandra Bhavirisetty",
  email: "ramchandra.bhavirisetty7@gmail.com",
  linkedin: "https://www.linkedin.com/in/ramc1918/",
  github: "https://github.com/ram-1918/",
  venture: "NoteLite Inc.",
  role: "Founder",
};

export const companyLogos = [
  {
    name: "Cisco",
    logo: ciscoLogo,
  },
  {
    name: "Goldman Sachs",
    logo: goldmanLogo,
  },
  {
    name: "Vanguard",
    logo: vanguardLogo,
  },
  {
    name: "CRED",
    logo: credLogo,
  },
];

export const services = [
  {
    Icon: Brain,
    title: "Agentic AI",
    text: "Building LLM pipelines that actually do things — multi-step reasoning, tool calling, memory retrieval, and self-correcting workflows that keep running even when things go sideways.",
  },
  {
    Icon: Workflow,
    title: "Backend Engineering",
    text: "Writing event-driven microservices and autonomous orchestrators in Python — systems that plan, decide, and execute on their own without someone babysitting every step.",
  },
  {
    Icon: Database,
    title: "Data & Cloud",
    text: "Working across PostgreSQL, MongoDB, Qdrant, and AWS — storing memories, embeddings, and context so the system always knows what happened, what to retrieve, and what to do next.",
  },
];

import { Project } from './types';
export type { Project };

export const projectsData: Project[] = [
  {
    id: 4,
    title: "Development of On-Device VLA-Based Real-Time Action Intelligence Technology for Task Execution of Autonomous Agents",
    description: "Research on on-device vision-language-action models that let humanoid robots learn tasks from human demonstration videos and carry them out safely at real industrial sites.",
    imageUrl: "/images/projects/pvla_key.jpg",
    agency: "IITP",
    period: "2026.04 - 2029.12",
    organizations: ["KIST", "Korea Univ", "POSCO Holdings"],
    link: "/projects/4",
    details: {
      budget: "KRW",
      content: [
        {
          title: "Research Objectives",
          description: "This research aims to develop a lightweight on-device P-VLA (Physical Vision-Language-Action) model based on a Mixture-of-Experts (MoE) architecture. Using a unified human-humanoid representation that includes physical properties, the robot learns task behaviors from videos of human workers. Through real-time hierarchical reasoning and control, it perceives its surroundings and sudden hazards, responds to them, and performs tasks safely according to the task specification. The model will be validated in industrial environments where humans and humanoids work side by side.",
          imageUrl: "/images/projects/pvla_obj.jpg",
        },
        {
          title: "Key Research Areas",
          description: "1. On-device P-VLA intelligence: a quad-modal (vision, touch, dynamics, environment) UV-map encoder and an MoE architecture that minimizes active parameters, so that a 30B-scale P-VLA model runs in real time (50 ms) on a Korean NPU\n2. Heterogeneous computing framework: a Task Compiler that turns complex natural-language instructions into unit robot actions, and an on-device runtime that automatically pipelines workloads between CPU and NPU\n3. Hybrid whole-body control and safety: combining the stability of model-based control (MPC) with the robustness of learning-based control (RL), with an OS-level safety layer that detects and avoids sudden hazards within 0.05 s and recovers from falls\n4. Industrial field validation: a new physical-property-tagged dataset built from videos of skilled workers, and hybrid control for handling non-rigid objects, demonstrated at a POSCO site",
          imageUrl: "/images/projects/pvla_key.jpg",
        },
        {
          title: "Expected Impact",
          description: "This research will secure original P-VLA technology for fully autonomous robot actions that keep working even when communication is lost, optimized for Korean NPUs. It will raise productivity by automating unstructured processes that are hard to automate today, and reduce dependence on foreign technology. By having robots take over dangerous, heavy work, it will help prevent industrial accidents, ease labor shortages, and preserve the know-how of skilled workers. We also plan to release the VLA model as open source and share data to lower the barrier to robotics research in Korea."
        }
      ]
    }
  },
  {
    id: 3,
    title: "Development of Self-Evolutionary Embodied AGI Platform through Real-World Experience",
    description: "Research on developing artificial general intelligence through embodied interaction with the physical world.",
    imageUrl: "/images/projects/eagi_obj.png",
    agency: "IITP",
    period: "2025.04 - 2029.12",
    organizations: ["KIST", "Yonsei Univ", "KRM"],
    link: "/projects/3",
    details: {
      budget: "KRW",
      content: [
        {
          title: "Research Objectives",
          description: "This research aims to enhance artificial intelligence's generalization capabilities through interaction with the physical world. We seek to build theoretical foundations and conduct experimental validation using robots.",
          imageUrl: "/images/projects/eagi_obj.png",
        },
        {
          title: "Key Research Areas",
          description: "1. Learning through physical interaction\n2. Building theoretical foundations for generalized intelligence\n3. Developing robotic systems for experimental validation\n4. Research on human-robot interaction",
          imageUrl: "/images/projects/eagi_key.png",
        },
        {
          title: "Expected Impact",
          description: "Through this research, we expect to enhance AI's generalization capabilities and validate its applicability in the real physical world. Additionally, we aim to present a new paradigm for human-robot interaction."
        }
      ]
    }
  },
  {
    id: 2,
    title: "Omni-reasoning Process and Embodied Intelligence Model",
    description: "Research on natural and intuitive interaction between humans and robots.",
    imageUrl: "/images/projects/omni_obj.png",
    agency: "KIST",
    period: "2025.01 - 2027.12",
    organizations: ["KIST", "Korea Univ"],
    link: "/projects/2",
    details: {
      budget: "KRW",
      content: [
        {
          title: "Research Objectives",
          description: "This research aims to develop a novel omni-reasoning process that enables robots to understand and respond to human intentions naturally. We focus on creating an embodied intelligence model that can process multi-modal information and generate appropriate responses in real-time.",
          imageUrl: "/images/projects/omni_obj.png",
        },
        {
          title: "Key Research Areas",
          description: "1. Development of omni-reasoning process for multi-modal understanding\n2. Creation of embodied intelligence model for natural interaction\n3. Implementation of real-time response generation system\n4. Integration of cognitive and physical capabilities in robots",
          imageUrl: "/images/projects/omni_key.png",
        },
        {
          title: "Expected Impact",
          description: "This research will contribute to the development of more intuitive and natural human-robot interaction systems. The omni-reasoning process and embodied intelligence model will serve as fundamental technologies for future service robots and assistive devices."
        }
      ]
    }
  },
  {
    id: 1,
    title: "Development of Artificial Intelligence for Text-based 3D Movie Generation",
    description: "Research on advanced robotics and control systems for various applications.",
    imageUrl: "/images/projects/text3d_obj.png",
    agency: "IITP",
    period: "2023.04 - 2025.12",
    organizations: ["KIST", "Postech", "Hanyang Univ", "Illuni"],
    link: "/projects/1",
    details: {
      budget: "KRW",
      content: [
        {
          title: "Research Objectives",
          description: "This research aims to develop an AI system that can generate high-quality 3D movies from text descriptions. We focus on creating a comprehensive framework that can understand narrative context, generate appropriate scenes, and produce realistic 3D animations automatically.",
          imageUrl: "/images/projects/text3d_obj.png",
        },
        {
          title: "Key Research Areas",
          description: "1. Natural language processing for story understanding\n2. 3D scene generation and composition\n3. Character animation and motion synthesis\n4. Integration of visual effects and sound design",
          imageUrl: "/images/projects/text3d_key.png",
        },
        {
          title: "Expected Impact",
          description: "This research will revolutionize the content creation industry by enabling automatic generation of 3D movies from text. The technology will significantly reduce production time and costs while maintaining high quality, making it accessible to a wider range of creators."
        }
      ]
    }
  }
]; 

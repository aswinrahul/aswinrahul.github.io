/**
 * Structured Project Catalog for Aswin Rahul VP
 * ---------------------------------------------------------------------------
 * Only verified public repositories and confirmed links are marked
 * `published: true`.
 *
 * LinkedIn restricts automated access to individual project posts (HTTP 999),
 * so candidate hardware & embedded builds are stored in `LINKEDIN_CANDIDATE_TEMPLATE`
 * with `published: false`. To publish any of them after adding verified details,
 * fill in the fields below and move the entry into `VERIFIED_PROJECTS` (or set
 * `published: true`).
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Aswin Rahul VP",
    displayName: "Aswin Rahul",
    github: "https://github.com/aswinrahul",
    linkedin: "https://www.linkedin.com/in/aswin-rahul-2568b926b/",
    portfolioUrl: "https://aswinrahul.github.io/"
  },

  verifiedProjects: [
    {
      id: "elexion-techfest",
      title: "ELEXION — CUSAT ECE Techfest Website",
      category: "web",
      categoryLabel: "Web & Campus",
      description:
        "Frontend website created for ELEXION, the Electronics and Communication Engineering technical festival at Cochin University of Science and Technology (CUSAT).",
      technologies: ["HTML", "CSS", "JavaScript", "CUSAT ECE"],
      role: "Web Development",
      image: "elexion-live.webp",
      imageAlt: "Live website screenshot of the ELEXION CUSAT ECE Techfest platform",
      links: [
        {
          label: "Open Live App",
          url: "https://aswinrahul.github.io/ELEXION/",
          type: "primary"
        },
        {
          label: "View on GitHub",
          url: "https://github.com/aswinrahul/ELEXION",
          type: "secondary"
        }
      ],
      published: true
    },
    {
      id: "iphonulator2",
      title: "iphonulator2 — Interactive Web App",
      category: "web",
      categoryLabel: "Frontend Build",
      description:
        "Interactive browser application built with HTML, CSS, JavaScript, and Vite, packaged for fast client-side delivery and deployed live on Vercel.",
      technologies: ["Vite", "HTML", "CSS", "JavaScript"],
      role: "Frontend Developer",
      image: "iphonulator2-live.webp",
      imageAlt: "Live application screenshot of iphonulator2 interactive iPhone details browser",
      links: [
        {
          label: "Open Live App",
          url: "https://iphonulator2.vercel.app",
          type: "primary"
        },
        {
          label: "View on GitHub",
          url: "https://github.com/aswinrahul/iphonulator2",
          type: "secondary"
        }
      ],
      published: true
    },
    {
      id: "engineering-portfolio",
      title: "Personal Engineering Portfolio",
      category: "opensource",
      categoryLabel: "UI & Architecture",
      description:
        "Warm editorial personal portfolio engineered with semantic HTML5, modular CSS tokens, WebP image optimization, accessible navigation, and Schema.org structured data.",
      technologies: ["HTML5", "CSS3", "JavaScript", "SEO & JSON-LD"],
      role: "Design & Engineering",
      image: "portfolio-live.webp",
      imageAlt: "Live website screenshot of Aswin Rahul VP personal engineering portfolio",
      links: [
        {
          label: "Open Live App",
          url: "https://aswinrahul.github.io/",
          type: "primary"
        },
        {
          label: "View on GitHub",
          url: "https://github.com/aswinrahul/aswinrahul.github.io",
          type: "secondary"
        }
      ],
      published: true
    }
  ],

  /**
   * Ready-to-complete structured schema for hardware & embedded projects shared on LinkedIn.
   * Populate verified descriptions, components, images, and LinkedIn post URLs before setting `published: true`.
   */
  linkedinProjectTemplates: [
    {
      id: "3d-scanner",
      title: "3D Scanner",
      category: "hardware",
      categoryLabel: "Embedded & Hardware",
      description: "",
      technologies: [],
      role: "",
      image: "",
      imageAlt: "",
      links: [
        {
          label: "View on LinkedIn",
          url: "https://www.linkedin.com/in/aswin-rahul-2568b926b/",
          type: "primary"
        }
      ],
      published: false,
      verificationNote: "Add verified summary, components, and LinkedIn post URL before publishing."
    },
    {
      id: "wall-climbing-dust-cleaning-robot",
      title: "Wall-Climbing Dust Cleaning Robot",
      category: "hardware",
      categoryLabel: "Robotics & Embedded",
      description: "",
      technologies: [],
      role: "",
      image: "",
      imageAlt: "",
      links: [
        {
          label: "View on LinkedIn",
          url: "https://www.linkedin.com/in/aswin-rahul-2568b926b/",
          type: "primary"
        }
      ],
      published: false,
      verificationNote: "Add verified summary, hardware architecture, and LinkedIn post URL before publishing."
    },
    {
      id: "esp32-wearable-monitoring",
      title: "ESP32-Based Wearable Monitoring Project",
      category: "hardware",
      categoryLabel: "IoT & ESP32",
      description: "",
      technologies: ["ESP32"],
      role: "",
      image: "",
      imageAlt: "",
      links: [
        {
          label: "View on LinkedIn",
          url: "https://www.linkedin.com/in/aswin-rahul-2568b926b/",
          type: "primary"
        }
      ],
      published: false,
      verificationNote: "Add verified sensor details, role, and LinkedIn post URL before publishing."
    }
  ]
};

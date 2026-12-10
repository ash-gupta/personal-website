/* ------------------------------------------------------------------
   Edit this file to change the site.

   hero         intro, rotating roles, stat pills, social links
   skills       grouped tags under Skills & stack
   experience   career timeline, newest first. A role with `earlier`
                renders as the quiet closing row (no invented detail).
   projects     the scrolling project story. `cat` must match an id
                in projectFilters (other than "all").
   writing      blog cards. href/img point at files already in repo.
   thoughts     short notes. Leave placeholder: true until the words
                are real — the card shows a Placeholder chip. Set
                placeholder: false to publish it. Optional href
                turns the card into a link.
   contact      closing call to action
   popup        welcome dialog. Set enabled: false to turn it off.
   nav          header links. ids must match section ids below.
   ------------------------------------------------------------------ */

window.SITE = {
  nav: [
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "writing", label: "Writing" },
    { id: "thoughts", label: "Thoughts" },
    { id: "contact", label: "Contact" },
  ],

  hero: {
    badge: "Melbourne",
    greeting: "Hey, I'm",
    name: "Ash Gupta",
    roles: [
      "Senior Embedded & AI Software Engineer",
      "Voice AI · STT/TTS · Telephony",
      "Safety-critical firmware & GenAI",
      "Building HelloDarl & side projects",
    ],
    lede: "6+ years shipping safety-critical software across medical devices, IoT, and AI. I build voice agents, embedded systems, and the weird side projects that keep me curious.",
    stats: [
      { value: "6+", label: "years engineering" },
      { value: "96%", label: "fall-detection accuracy" },
      { value: "500ms", label: "voice AI latency" },
    ],
    ctaLabel: "Get in touch",
    links: [
      { label: "LinkedIn", href: "https://linkedin.com/in/ash-gupta" },
      { label: "GitHub", href: "https://github.com/ash-gupta" },
    ],
  },

  skills: {
    tag: "// toolkit",
    title: "Skills & stack",
    blurb: "From bare-metal firmware to production GenAI pipelines.",
    groups: [
      {
        cat: "AI & agents",
        tags: ["LLM agents", "GenAI product dev", "AWS Bedrock", "OpenAI API", "MCP servers", "RAG"],
      },
      {
        cat: "Voice & speech",
        tags: ["Realtime STT/TTS", "Telephony", "Low-latency pipelines"],
      },
      {
        cat: "Embedded & systems",
        tags: ["C", "C++", "STM32 / ARM", "Embedded Linux", "FreeRTOS / Zephyr"],
      },
      {
        cat: "Cloud & delivery",
        tags: ["Python", "AWS (Lambda, S3, Terraform)", "Docker", "CI/CD"],
      },
    ],
  },

  experience: {
    tag: "// career",
    title: "Experience",
    blurb: "Safety-critical systems in healthcare, IoT, and AI.",
    roles: [
      {
        when: "2023 — now",
        where: "Melbourne",
        org: "Umps Health",
        role: "Senior Embedded Software Engineer",
        wins: ["GenAI in production", "96% fall detection", "Voice → LLM pipelines", "Elderly care IoT"],
        blurb: "Safety-critical smart-home systems for independent living — shipping speech-to-text, translation, and LLM replies under strict patient-safety and privacy requirements.",
      },
      {
        when: "2020 — 2023",
        where: "Auckland",
        org: "Fisher & Paykel Healthcare",
        role: "Product Development Engineer",
        wins: ["IEC 62304 / ISO 13485", "10× sensor accuracy", "120+ countries", "100k+ patients"],
        blurb: "Firmware for respiratory and sleep apnea devices at a global medtech company — plus a flow-sensor calibration algorithm that improved accuracy tenfold.",
      },
      {
        when: "Earlier",
        earlier: [
          { role: "Design Engineer", org: "Mimomax" },
          { role: "Summer Intern", org: "ILR" },
        ],
      },
    ],
  },

  projectFilters: [
    { id: "all", label: "All" },
    { id: "agents", label: "AI agents" },
    { id: "startup", label: "Startups" },
    { id: "web", label: "Web apps" },
  ],

  projects: [
    {
      id: "hellodarl",
      cat: "agents",
      title: "HelloDarl",
      status: "in progress",
      url: "https://www.hellodarl.com",
      tags: ["voice AI", "STT/TTS"],
      desc: "AI voice agent that calls elderly people for daily welfare check-ins. Custom pipeline (telephony, speech-to-text, LLM, text-to-speech, memory) running at around 500ms end-to-end.",
    },
    {
      id: "convfinqa",
      cat: "agents",
      title: "Financial agent (ConvFinQA)",
      status: "shipped",
      url: "https://github.com/ash-gupta/AI-Financial-Analysis",
      tags: ["LLM agents", "tool use"],
      desc: "Answers multi-turn questions about a financial document. Uses an LLM for reasoning plus a separate arithmetic tool for actual math — so it doesn’t hallucinate numbers.",
    },
    {
      id: "hermes",
      cat: "agents",
      title: "Hermes personal agent",
      status: "daily use",
      url: "https://hermes-agent.nousresearch.com/",
      tags: ["local LLM", "MCP"],
      desc: "Personal AI agent (Hermes, by Nous Research) connected to Obsidian and Discord. Also wired to a LinkedIn MCP server for job recommendations and research.",
    },
    {
      id: "youtube-story-creator",
      cat: "agents",
      title: "YouTube story creator",
      status: "live",
      url: "https://www.youtube.com/@sleepingslytherin",
      tags: ["content pipeline", "TTS"],
      desc: "Pipeline that generates a story from parameters, produces narration, and assembles a full video automatically.",
    },
    {
      id: "brewmymood",
      cat: "startup",
      title: "BrewMyMood",
      status: "pre-launch",
      url: "https://www.brewmymood.com",
      tags: ["custom blends", "product dev"],
      desc: "Custom tea blend service I’m building with my partner. Customers mix their own blends from ingredients; we’re sorting FoodTrader certification before market outreach.",
    },
    {
      id: "badminton-tracker",
      cat: "web",
      title: "Badminton games tracker",
      status: "live",
      url: "https://badminton.ashgupta.dev",
      tags: ["TrueSkill", "leaderboard"],
      desc: "Leaderboards for badminton — using Microsoft TrueSkill, extended to account for teammates, opponents, and margin of victory.",
    },
  ],

  writing: {
    tag: "// writing",
    title: "From the blog",
    blurb: "Engineering deep-dives, maker projects, and volunteer work.",
    posts: [
      {
        href: "blogs/carpark-monitor.html",
        img: "images/blogs/carpark-monitor/carpark_cover.png",
        alt: "Computer vision car park monitoring system",
        title: "Computer-vision car park monitor",
        blurb: "Camera-based system using background subtraction and a YOLO neural network to detect parking occupancy, reaching 91% accuracy. Published as a paper during my degree.",
      },
      {
        href: "blogs/automated-testing.html",
        img: "images/blogs/automated-testing/automated_testing_cover.jpg",
        alt: "Automated testing software control panel for RF test equipment",
        title: "Automated testing software for RF radios",
        blurb: "Built during an internship at Mimomax. A drag-and-drop GUI for running compliance test scripts on radios, cutting manual test time by 98%. Still in use years later.",
      },
      {
        href: "blogs/lasercut-map.html",
        img: "images/blogs/lasercut-map/christchurchMap_1.jpg",
        alt: "Laser-cut wooden map of Christchurch with epoxy-poured blue water",
        title: "Laser-cut wooden map of Christchurch",
        blurb: "Taught myself CAD and laser cutting to build a layered wooden map of my hometown — land and streets cut from plywood, water poured in blue epoxy.",
      },
      {
        href: "blogs/rocketbins.html",
        img: "images/blogs/rocketbins/rocketbins_cover.png",
        alt: "Volunteering with preschoolers to build rocket-shaped rubbish bins",
        title: "Rocket-shaped rubbish bins",
        blurb: "Volunteered with SouthSci to design and build rocket-shaped rubbish bins with preschoolers in South Auckland, teaching science and waste awareness through a hands-on build.",
      },
    ],
  },

  thoughts: {
    tag: "// notes",
    title: "Thoughts",
    blurb: "Short notes. Cards marked Placeholder are drafts — edit them in data/site.js.",
    notes: [
      {
        placeholder: true,
        title: "Placeholder title",
        body: "Swap this card for a real note in data/site.js. Set placeholder to false when it’s ready.",
      },
      {
        placeholder: true,
        title: "Another placeholder",
        body: "Same shape as the others: a title and a sentence or two. Delete the object to remove the card.",
      },
      {
        placeholder: true,
        title: "Third placeholder",
        body: "Add an href if the note should link out — to a post, a repo, or anything else.",
      },
    ],
  },

  contact: {
    tag: "// say hello",
    title: "Let's build something",
    blurb: "Happy to walk through any project, talk embedded systems, or geek out about voice AI.",
    email: "iam.ash@hotmail.com",
  },

  footer: {
    links: [
      { label: "LinkedIn", href: "https://linkedin.com/in/ash-gupta" },
      { label: "Badminton", href: "https://badminton.ashgupta.dev" },
    ],
  },

  popup: {
    enabled: true,
    kicker: "A note for BuildPass",
    title: "Hello, BuildPass",
    body: "Thank you for considering me. I'm excited for this opportunity, and I can't wait to show you what I've done so far.",
    emphasis: "I'm a builder — just like you guys.",
    button: "Let's explore →",
  },
};

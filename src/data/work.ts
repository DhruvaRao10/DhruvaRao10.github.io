// the home page shows `short`, /work/ shows `line` and `body`
export type Work = {
  id: string;
  title: string;
  line: string;
  short: string;
  when: string;
  body: string[];
  links: { label: string; href: string }[];
  private?: boolean; // true = title isnt a link on the home page
};

export const work: Work[] = [
  {
    id: 'smol-phy',
    title: 'Smol-Phy-Reasoning',
    line: 'Teaching a sub-4B model to work through graduate physics',
    short: 'Qwen3 models from 0.6B to 4B, post-trained with GRPO to work through graduate physics step by step. I built the data pipeline from PhysicsEval, PhysReason and OpenMathReasoning-mini, and compare against much larger models on PhyBench.',
    when: 'Dec 2025 to now',
    body: [
      'Small models usually fall apart on long reasoning chains, and it gets worse when the problem comes with a diagram. I wanted to see how far RL can push one before you have to scale up.',
      'I post-train Qwen3 models from 0.6B to 4B with GRPO and a structured reasoning template, on a data pipeline I built from PhysicsEval, PhysReason and OpenMathReasoning-mini. PhyBench is where I compare them with much larger models. Next up is a DINOv2 vision encoder, BLIP-2 style, so it can read things like circuit diagrams.',
    ],
    links: [
      { label: 'Code', href: 'https://github.com/DhruvaRao10/smol-phy-reasoning' },
      { label: 'Dataset', href: 'https://huggingface.co/datasets/DrDrunkenstein22/qwen0.6b-phy-reason' },
    ],
  },
  {
    id: 'code-graph',
    title: 'Code graph for a coding agent',
    private: true,
    line: 'Graph-RAG over a large C++ codebase, in production at work',
    short: 'Graph-RAG over a big C++ operating system codebase. Tree-sitter builds a dependency graph and the agent walks it, where it used to grep. In production at Hitachi Digital, with 30% fewer tokens and 18% better root cause accuracy over about 200 bugs.',
    when: '2025 to now',
    body: [
      'Coding agents search with grep, and grep finds text that matches, not code that is connected. On a big C++ operating system codebase that means the agent keeps reading the wrong files.',
      'So I parse the code with Tree-sitter into a dependency graph and let the agent walk it: callers, callees, shared structs, the implementation behind an interface. It started as something I did on the side and is now internal tooling at Hitachi Digital. Over about 200 bugs it used 30% fewer tokens and found the root cause 18% more accurately.',
    ],
    links: [],
  },
  {
    id: 'tulu-lm',
    title: 'Tulu-LM',
    line: 'Language models and open corpora for Tulu, Kannada and Sanskrit',
    short: 'A seq2seq translation model for Tulu and Kannada, and the text I collect along the way: 10,000 rows of Tulu and 241,000 rows from the Sanskrit Puranas.',
    when: 'Jul 2025 to now',
    body: [
      'Tulu and Sanskrit have rich literary traditions and are mostly invisible to modern NLP. The hard part is not the model, it is that the text barely exists in a usable form.',
      'I built a transformer seq2seq translation model with rotary embeddings and fine-tuned it on the Samanantar corpus. I also publish the data I collect, including 10,000 rows of Tulu text and 241,000 rows from the Sanskrit Puranas.',
    ],
    links: [
      { label: 'Models', href: 'https://huggingface.co/DrDrunkenstein22' },
      { label: 'Tulu text', href: 'https://huggingface.co/datasets/DrDrunkenstein22/Tulupedia' },
      { label: 'Sanskrit Puranas', href: 'https://huggingface.co/datasets/DrDrunkenstein22/snskrt_purans' },
    ],
  },
  {
    id: 'pratyaksha',
    title: 'Pratyaksha',
    line: 'Ask questions of research papers and lecture videos',
    short: 'Explains ML papers and lecture videos with RAG over PDFs and YouTube. FastAPI, MySQL and S3 behind a React front end.',
    when: 'Oct 2024 to Jun 2025',
    body: [
      'A RAG platform that summarises and explains ML papers. It pulls context out of PDFs and YouTube videos with LlamaIndex, and has a forum for arguing about the papers.',
      'FastAPI, MySQL and S3 behind a React front end.',
    ],
    links: [{ label: 'Code', href: 'https://github.com/DhruvaRao10/Pratyaksha' }],
  },
];

import type { AiAnswerRecord } from '@/lib/types';

/**
 * Sample cited answers. Every citation index points into `sourceIds`,
 * and every source id resolves to an entry in lib/data/web-results.ts.
 */
export const aiAnswers: AiAnswerRecord[] = [
  {
    id: 'large-language-models',
    title: 'How do large language models work?',
    tags: ['ai', 'llm', 'language', 'models', 'transformers', 'attention'],
    sourceIds: ['llm-primer', 'attention-mechanics', 'ai-calibration'],
    paragraphs: [
      {
        text: 'A large language model is trained to predict the next token in a sequence. Repeating that task across enormous amounts of text teaches it grammar, facts, and many patterns of reasoning as a side effect.',
        citations: [1],
      },
      {
        text: 'The core architecture is the transformer. Self-attention lets each token weigh every other token in the context, which is how the model keeps track of a pronoun’s referent or a variable defined forty lines earlier.',
        citations: [2],
      },
      {
        text: 'Fluent output is not the same as verified output. Calibrated systems expose how confident they are and point to the evidence behind a claim, so people can check the parts that matter.',
        citations: [3],
      },
    ],
    followUps: [
      'What is retrieval-augmented generation?',
      'Where does AI training data come from?',
      'How do transformers use attention?',
    ],
  },
  {
    id: 'climate-and-energy',
    title: 'What is slowing down carbon removal?',
    tags: ['climate', 'carbon', 'emissions', 'capture', 'energy', 'batteries', 'renewables', 'warming'],
    sourceIds: ['carbon-capture-status', 'grid-batteries', 'temperature-anomalies'],
    paragraphs: [
      {
        text: 'Direct air capture works chemically, but it still needs large amounts of energy and capital. Most operating plants remove a small fraction of a single year’s emissions.',
        citations: [1],
      },
      {
        text: 'Cheaper clean power matters for every route to lower emissions. Battery fleets help match solar and wind output to demand, which lowers the cost of the electricity that any capture process would also need.',
        citations: [2],
      },
      {
        text: 'The long-run temperature record shows why the timeline is urgent. Surface warming has accelerated since the late twentieth century, which narrows the room for slow deployment.',
        citations: [3],
      },
    ],
    followUps: [
      'How do grid-scale batteries work?',
      'How are global temperature records built?',
      'What are the reef recovery trends?',
    ],
  },
  {
    id: 'deep-ocean-life',
    title: 'Why do deep-sea animals glow?',
    tags: ['ocean', 'marine', 'bioluminescence', 'deep', 'sea', 'coral', 'reef', 'plastic'],
    sourceIds: ['deep-sea-bioluminescence', 'coral-recovery', 'trench-plastics'],
    paragraphs: [
      {
        text: 'Most animals in the midwater zone make their own light. Chemical reactions produce a brief glow, and the animals use it to attract prey, startle predators, or find partners in the dark.',
        citations: [1],
      },
      {
        text: 'Ocean life is also under pressure from warming. Reefs recover best where grazers are diverse and cool currents keep bleaching events shorter.',
        citations: [2],
      },
      {
        text: 'Even the deepest seabed is not untouched. Synthetic fibres have been found in trench sediment, which suggests pollution travels farther than most people expect.',
        citations: [3],
      },
    ],
    followUps: [
      'How do coral reefs recover from bleaching?',
      'How does plastic reach the deepest trenches?',
      'Which animals produce bioluminescence?',
    ],
  },
  {
    id: 'saturn-rings',
    title: 'Where did Saturn’s rings come from?',
    tags: ['space', 'saturn', 'rings', 'planetary', 'astronomy', 'telescope', 'webb', 'galaxies', 'nebula'],
    sourceIds: ['saturn-ring-formation', 'webb-deep-field', 'narrowband-astrophotography'],
    paragraphs: [
      {
        text: 'The leading explanations are a shattered moon, a passing comet, or material that never gathered into a moon. Measurements of the rings’ age and ice purity have ruled some of these out.',
        citations: [1],
      },
      {
        text: 'Modern telescopes make these questions easier to test. Infrared instruments have revealed galaxies that formed within a few hundred million years of the Big Bang.',
        citations: [2],
      },
      {
        text: 'Amateur astronomers can study nebulae too. Narrowband filters isolate the emission lines of hydrogen, oxygen, and sulphur, which makes faint gas clouds visible even under light pollution.',
        citations: [3],
      },
    ],
    followUps: [
      'How were the first deep-field galaxies found?',
      'How do narrowband filters work?',
      'What is the Cassini mission’s biggest discovery?',
    ],
  },
  {
    id: 'typography-craft',
    title: 'What makes good typography on screens?',
    tags: ['typography', 'fonts', 'type', 'typeface', 'kerning', 'spacing', 'variable', 'design'],
    sourceIds: ['variable-fonts-css', 'kerning-spacing', 'typeface-history'],
    paragraphs: [
      {
        text: 'Good screen typography balances legibility, rhythm, and personality. Variable fonts let a single file change weight and width smoothly, so headings and body text can share one family.',
        citations: [1],
      },
      {
        text: 'Spacing is judged by eye as much as by table. Kerning tables handle common letter pairs, but designers still adjust problem pairs to keep the texture of a line even.',
        citations: [2],
      },
      {
        text: 'Most of the faces people read today descend from metal type and the foundries that cut it. Knowing that history helps when choosing a face that suits the voice of a product.',
        citations: [3],
      },
    ],
    followUps: [
      'How do I make fluid type with CSS?',
      'What is optical kerning?',
      'Which typefaces came from letterpress?',
    ],
  },
  {
    id: 'coffee-science',
    title: 'How does roast level change coffee flavour?',
    tags: ['coffee', 'flavor', 'roast', 'roasting', 'brew', 'brewing', 'origin', 'espresso', 'terroir'],
    sourceIds: ['roast-curves', 'coffee-terroir', 'pour-over-ratios'],
    paragraphs: [
      {
        text: 'Roasting drives sugars to caramelise and aromatic compounds to form. Lighter roasts keep more of the origin character, while darker roasts emphasise bitterness and body.',
        citations: [1],
      },
      {
        text: 'Where the coffee grew matters as well. Altitude and rainfall change how cherries ripen, which shapes the sweetness and acidity that a roaster can work with.',
        citations: [2],
      },
      {
        text: 'Brewing finishes the job. Community recipes suggest that grind size and water ratio can shift a cup more than small changes in roast, so it is worth testing one variable at a time.',
        citations: [3],
      },
    ],
    followUps: [
      'What happens at first crack?',
      'How does altitude affect coffee?',
      'What is a good pour-over ratio?',
    ],
  },
];

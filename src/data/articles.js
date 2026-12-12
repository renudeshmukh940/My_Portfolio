export const articles = [
  {
    id: 5, title: 'Inference engineering for faster AI responses',
    category: 'AI systems', date: 'December 12, 2026',
    description: 'Why does a chatbot pause before the first word, then stream the rest? Measure both delays and decide what to optimize.',
    chapters: [
      {
        title: 'Two ways a reply feels slow',
        text: [
          'Imagine asking an admissions assistant for the deadline to upload a document. It takes three seconds to start, then prints a short answer almost instantly. A second assistant starts immediately but takes ten seconds to finish. Which system needs a faster model?',
          'I would start with a trace. Inference engineering covers how a trained model serves real requests, from scheduling work to managing memory. The first assistant might be waiting for a database query or a free GPU. The second might be generating a long explanation for a question that only needs a date.',
          'Measure time to first token (TTFT) from the client sending a request to receiving the first token. Then measure the gaps between output tokens. Keep client and server clocks separate. A proxy that buffers the stream can make a healthy server look slow.'
        ]
      },
      {
        title: 'Follow one request',
        text: [
          'After retrieval and queueing, the model processes the prompt. This stage is called prefill. In a typical decoder-only transformer, it builds a cache of attention keys and values (the KV cache) and produces the scores used to choose the first token.',
          'During decode, the model uses the cached state and the latest token to predict the next one. Each new token extends the sequence. Longer replies take more steps, and keeping many long conversations active puts pressure on memory.',
          'Try halving the answer length below. The first token arrives at exactly the same time in this simplified model. Now raise the initial delay and watch what happens to a short answer.'
        ],
        lab: true
      },
      {
        title: 'Match the fix to the trace',
        text: [
          'Slow start, repeated prompt. Suppose every question begins with the same admissions handbook. Automatic prefix caching can reuse work for a matching sequence of initial tokens. Put stable instructions first and the varying question last. A changing timestamp at the beginning can spoil the match. Compare cold and warm requests separately.',
          'Slow stream, light traffic. Speculative decoding lets a draft mechanism propose several tokens for the target model to verify together. If too few proposals are accepted, verification overhead can outweigh the savings. Measure the acceptance rate and inter-token latency on your own prompts.',
          'Uneven streaming under load. A large incoming prompt can compete with ongoing generation. Test chunked prefill first. In larger deployments, separating prefill and decode workers allows independent tuning, but transferring KV state adds work. Treat that split as a latency experiment with a throughput cost to measure.'
        ]
      },
      {
        title: 'Run a fair comparison',
        text: [
          'Create a small replay set with short deadline questions, long policy excerpts and follow-ups that share a prefix. Record input length, output length, arrival rate and the number of concurrent requests. Hold model, hardware and sampling settings constant while changing one serving option.',
          'Start with the server metrics below. For every workload group, compare median and 95th-percentile start times, streaming gaps, completed requests per second and cost per correct answer. Check the actual dates and citations against the handbook. A faster reply that invents a deadline fails the test.'
        ],
        code: ['vLLM · metric names', `vllm:request_queue_time_seconds
vllm:time_to_first_token_seconds
vllm:inter_token_latency_seconds
vllm:e2e_request_latency_seconds`]
      }
    ],
    sources: [
      ['vLLM metrics', 'https://docs.vllm.ai/en/latest/usage/metrics/'],
      ['Automatic prefix caching', 'https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/'],
      ['Speculative decoding', 'https://docs.vllm.ai/en/latest/features/speculative_decoding/'],
      ['Disaggregated prefill', 'https://docs.vllm.ai/en/latest/features/disagg_prefill/']
    ]
  },
  {
    id: 4, title: 'How generative AI builds an image',
    date: 'April 25, 2026', category: 'Generative AI',
    description: 'Follow a classroom illustration from random noise to a finished image, and compare diffusion with GANs.',
    chapters: [
      {
        title: 'Start with a drawing prompt',
        text: [
          'Ask for a school courtyard at sunrise twice and you might get two different buildings. The prompt describes what should fit the scene. It leaves the number of windows, the shape of the roof and the angle of the light open.',
          'A generative model learns patterns in its training examples and uses them to produce new samples. For a text model the next choice might be a token. For an image model it might be an update to a grid of noisy values. Those different choices shape how we control the result.'
        ]
      },
      {
        title: 'Two networks learn together',
        text: [
          'In a generative adversarial network (GAN), the generator maps a random input to an image. A discriminator learns to distinguish training examples from generated ones. Its feedback gives the generator a training signal.',
          'Imagine a generator that produces convincing red school buildings every time. Individual samples look good, but the collection misses most of the variation in the training set. This failure is called mode collapse. A useful review puts many samples side by side.',
          'Once trained, a basic GAN can produce an image in a single generator pass. The discriminator stays behind during generation.'
        ]
      },
      {
        title: 'Diffusion works in steps',
        text: [
          'During training, a diffusion system adds controlled amounts of noise to examples. In one common formulation, the network learns to predict the added noise given the noisy input and the current time step.',
          'At generation time, a sampler starts with random noise and uses successive predictions to refine the image. Text conditioning guides the process toward the courtyard. In latent diffusion, these updates happen in a compressed representation that a decoder turns back into pixels.',
          'This sketch shows the roles of the components. The scheduler determines how each prediction changes the sample.'
        ],
        code: ['Sampling loop · pseudocode', `state = random_noise(seed)
context = encode_text(prompt)
for t in scheduler.timesteps:
    noise = model(state, t, context)
    state = scheduler.step(noise, t, state)
image = decode(state)`]
      },
      {
        title: 'Make variations useful',
        text: [
          'For a poster, hold the model, seed and sampler fixed while changing one phrase. Compare “sunrise behind the roof” with “morning light from the left”. Then vary the seed to see whether the instruction holds across compositions.',
          'Keep dates, school names and application instructions in a separate editable text layer. The illustration can change freely while the approved copy stays exact. That separation also makes it easier to translate the poster or reuse it next term.'
        ]
      }
    ],
    sources: [['Generative Adversarial Nets', 'https://arxiv.org/abs/1406.2661'], ['Denoising Diffusion Probabilistic Models', 'https://arxiv.org/abs/2006.11239'], ['Latent diffusion', 'https://arxiv.org/abs/2112.10752']]
  },
  {
    id: 3, title: 'Inside a transformer’s attention layer',
    date: 'March 23, 2026', category: 'Machine learning',
    description: 'Work through a two-token example by hand, then turn the attention calculation into a small Python function.',
    chapters: [
      {
        title: 'What does “it” refer to?',
        text: [
          'Read this sentence. “The clerk scanned the form because it was handwritten.” To interpret “it”, you probably looked back to “form”. A transformer builds context by letting each token combine information from other positions.',
          'The model starts with token embeddings and information about position. Inside a self-attention layer, learned projections produce three vectors for each token. The query describes what a position is looking for, the key gives other positions something to match, and the value carries the information they can receive.'
        ]
      },
      {
        title: 'Calculate one weighted sum',
        text: [
          'Suppose the query for “it” gets scaled match scores of 2 for “form” and 0 for “clerk”. For this illustration we ignore every other position. Softmax exponentiates the two scores and divides by their sum, giving weights of approximately 0.88 and 0.12.',
          'If the corresponding value vectors are [1, 0] and [0, 1], the result is [0.88, 0.12]. Real heads work with longer vectors. These invented weights demonstrate the arithmetic and cannot establish why a trained model produced an answer.'
        ],
        code: ['Python · standard library', `from math import exp

def attention(scores, values):
    largest = max(scores)
    weights = [exp(s - largest) for s in scores]
    total = sum(weights)
    return [sum(w * x for w, x in zip(weights, column)) / total
            for column in zip(*values)]

print(attention([2, 0], [[1, 0], [0, 1]]))`]
      },
      {
        title: 'Build the attention matrix',
        text: [
          'Stack the vectors into matrices Q, K and V. Each row of QKᵀ contains the matches for one query. Divide by the square root of the key dimension to keep large dot products from pushing softmax toward extreme weights. Apply softmax across each row, then multiply by V.',
          'A causal mask excludes future positions before softmax. When predicting the next word after “it was”, the model cannot peek at “handwritten”. Multiple heads run their own projections, and the layer mixes their outputs.'
        ],
        code: ['PyTorch · one causal head', `import torch

def causal_attention(q, k, v):
    scores = (q @ k.transpose(-2, -1)) / q.size(-1) ** 0.5
    future = torch.ones_like(scores, dtype=torch.bool).triu(1)
    weights = scores.masked_fill(future, -torch.inf).softmax(-1)
    return weights @ v`]
      },
      {
        title: 'From a layer to a language model',
        text: [
          'The original transformer paired an encoder with a decoder for translation. Encoder models such as BERT can use both sides of a token to build a representation. A causal decoder generates a continuation one token at a time.',
          'That difference matters when serving a chatbot. Earlier keys and values can be saved across generation steps. The resulting KV cache avoids recomputing old projections, but each active conversation occupies memory. That trade-off is where model architecture meets inference engineering.'
        ]
      }
    ],
    sources: [['Attention Is All You Need', 'https://arxiv.org/abs/1706.03762'], ['BERT', 'https://arxiv.org/abs/1810.04805']]
  },
  {
    id: 2, title: 'Build an attachment workflow in n8n',
    date: 'October 14, 2025', category: 'Automation',
    description: 'Route email attachments to Drive, send a Slack update and handle retries without duplicating files.',
    chapters: [
      {
        title: 'Sketch the handoff',
        text: [
          'A coordinator opens a shared mailbox each morning, saves application PDFs to a folder and tells a colleague what arrived. Most days the work is predictable. On a busy day the same message might be processed twice.',
          'Before opening n8n, write down the unit of work. Here it is one attachment, because a message can contain several files. The success condition is one stored copy and a notification that points to it.',
          'To split a test email, place a JavaScript Code node after the step that downloads the attachments. Choose Run Once for All Items. This example expects the Gmail message ID in json.id and one binary field per attachment. A message with no files produces no output. Check the output with a two-file email before connecting Drive.'
        ],
        code: ['n8n Code node · JavaScript', `return $input.all().flatMap((item, index) => {
  const messageId = item.json.id;
  if (!messageId) throw new Error("Missing Gmail message ID");
  return Object.entries(item.binary ?? {}).map(([field, file]) => ({
    json: { messageId, field, mimeType: file.mimeType },
    binary: { data: file },
    pairedItem: index
  }));
});`]
      },
      {
        title: 'Connect the nodes',
        text: [
          'Start with a Gmail Trigger scoped to a test label. Fetch the message with attachment downloads enabled. Inspect the execution output to see how the binary fields are named. Split the files into individual items while carrying the message ID forward.',
          'In an IF node, compare {{ $json.mimeType }} with application/pdf. Send other types to a review list. For the upload, set the Drive input binary field to data. Before enabling retries, map a stable attachment ID from the source message alongside the message ID. The sample field name only identifies a binary slot. Two people can submit a file called application.pdf.',
          'Pass the uploaded file ID to Slack and include a link to the restricted folder. Keep document contents out of the notification.'
        ],
        code: ['Workflow map', `Gmail trigger → Fetch message → One item per file
  ├─ Unsupported type → Review list
  └─ PDF → Check attachment ID
       ├─ Already stored → Read saved Drive ID
       └─ New → Upload → Save Drive ID
     → Check notification status → Notify if needed`]
      },
      {
        title: 'What if Slack is down?',
        text: [
          'A successful upload followed by a failed notification is a partial success. Persist the Drive ID before sending the message. On retry, read the stored ID and resume at the notification step. Use a unique database key and an atomic claim if multiple executions can process the same attachment.',
          'A crash between the upload and saving its ID still leaves a gap. Put the stable identifier in file metadata so a recovery step can look for an existing upload. If a send times out, check whether the message arrived before retrying.',
          'Configure an error workflow for failed production runs. Test with an empty email, two PDFs with the same name, a duplicate delivery and an unavailable destination. Check the stored files and messages after each run.'
        ]
      },
      {
        title: 'Choose a workflow worth maintaining',
        text: [
          'The same pattern works for routing support requests, onboarding a customer or archiving meeting notes. Pick a task where you can name the trigger, the owner and the evidence of success.',
          'When comparing n8n, Make and Zapier, try the same failure on each platform. Can a teammate find the failed step, inspect the right data and retry safely? Include hosting, updates and execution volume when estimating cost.'
        ]
      }
    ],
    sources: [
      ['Gmail Trigger', 'https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.gmailtrigger/'],
      ['n8n data structure', 'https://docs.n8n.io/data/data-structure/'],
      ['Item linking in the Code node', 'https://docs.n8n.io/data/data-mapping/data-item-linking/item-linking-code-node/'],
      ['n8n branching', 'https://docs.n8n.io/flow-logic/splitting/'],
      ['n8n error handling', 'https://docs.n8n.io/flow-logic/error-handling/']
    ]
  },
  {
    id: 1, title: 'When does a workflow need an AI agent?',
    date: 'September 14, 2025', category: 'Generative AI',
    description: 'Give an application assistant a small toolbox, a clear stopping rule and a safe way to ask for help.',
    chapters: [
      {
        title: 'Start with the question',
        text: [
          '“Has my application been received?” needs one lookup after the applicant signs in. A fixed workflow is a good fit. Now consider “I uploaded my certificate yesterday, so why does the portal still ask for it?”',
          'The second question might require checking upload history, reading a rejection reason and finding a current rule. Which step comes next depends on what the previous step returned. That is a useful place to consider an agent.',
          'An agent can choose a tool, inspect the observation and decide whether to continue. The surrounding application still decides which tools exist, what data they can access and when execution must stop.'
        ]
      },
      {
        title: 'Make a small toolbox',
        text: [
          'Give the assistant two read-only operations. One returns the current applicant’s upload status and reason code. The other retrieves the published rule for that code. Bind applicant identity to the authenticated session on the server.',
          'For a file marked unreadable, the assistant can explain the rejection and link to the relevant instructions. For a pending review, it should report that state and stop. It has no reason to infer that a missing approval means a rejection.'
        ]
      },
      {
        title: 'Put a limit on the loop',
        text: [
          'This JavaScript example accepts a planner and two trusted lookup functions. The planner chooses an operation. Only the application executes it. A formatter checks the observations before displaying them.'
        ],
        code: ['JavaScript · bounded tool loop', `async function investigate(plan, status, rule, format) {
  const facts = {};
  for (let step = 0; step < 3; step++) {
    const action = await plan({ ...facts });
    if (action === "status" && !facts.status) {
      facts.status = await status();
    } else if (action === "rule" && facts.status?.reason && !facts.rule) {
      facts.rule = await rule(facts.status.reason);
    } else if (action === "finish" && facts.status) {
      return format(facts);
    } else break;
  }
  return "Please ask a reviewer to check this upload.";
}`]
      },
      {
        title: 'Test the decisions',
        text: [
          'Replay three cases with stub tools. A pending upload should need only a status check. An unreadable file should produce a rule lookup. A repeated request for the same status should trigger the fallback.',
          'Then simulate a lookup timeout. Have the caller catch the error and route the case to a reviewer. A failed lookup tells us nothing about whether the upload succeeded.',
          'Compare these traces with a simple rules-based version. If the same two branches cover almost every case, keep the fixed workflow. Reserve model-driven planning for requests where the extra flexibility earns its cost.'
        ]
      }
    ],
    sources: [['Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'], ['ReAct', 'https://arxiv.org/abs/2210.03629']]
  },
].map(article => ({
  ...article,
  href: '/Blog/Blog' + article.id,
  minutes: Math.ceil(article.chapters.flatMap(c => c.text).join(' ').split(/\s+/).length / 180) + 1,
}));

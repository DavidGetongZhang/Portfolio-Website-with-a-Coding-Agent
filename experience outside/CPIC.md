# Customer Intent Extraction Project

## Overview

This project —— Customer Intent Extraction —— analyzes conversations between China Pacific Insurance Company's customers on WeChat and customer service agents to identify actual customer needs and guide the development of business mini-programs. A valid customer intent is defined as requiring all 3 components: an action, an entity, and a non-empty attribute.

The stakeholders of this project are those mini-program developers.

## Evolution of the Extraction Process

1. High-Frequency Words & Keywords
- Extract frequent words and keywords from single messages.
- Shortcoming: This pipeline produces noisy, ambiguous outputs (e.g., greetings like "hello" or standalone words like "insurance" and "payment" without clear action-object clarity) due to short, isolated messages and generic vocabulary.

2. POS (part of speech) Fusion (Verb + Adjective + Noun + Message Standardization)
- Add message standardization (synonym replacement, completion, noise removal) and jieba part-of-speech tagging to extract core verbs, nouns, and modifiers.
- Help clarify some requests (such as buying insurance or checking quotes).
- Shortcoming: This pipeline struggles with colloquial or incomplete single messages, ongoing synonym dictionary maintenance, inaccurate modifier parsing, and slower runtime on multi-turn chats.

3. LLM Direct Extraction & Intent Consolidation (qwen3.7-plus + Guangdong E2C Data)
- Switch to 20422 raw customer-agent chat records from CPIC's Guangdong branch
- Individual messages are cleaned and grouped by customer ID into 3668 multi-turn conversations to provide full conversational context.
- Use Alibaba's qwen3.7-plus model to extract valid intents directly, then add an intent-merging step to address overly granular/divergent intents (such as consolidating variations of fee or activity inquiries), though minor manual merging remained necessary.

4. Dual-Model Split & Prompt Engineering
- Split the 3668 conversations into 2934 training and 734 test dialogues, dividing work into Model 1 (valid intent classification) and Model 2 (intent extraction), with manual review for evaluation.
- Model 1 achieved 96.6% training and 97% test accuracy; Model 2 improved from 77% (train) / 85% (test) to 85% on both after adding prompt rules (vocabulary expansion, banning duplicate words, separating status notifications from business requests, and strict modifier rules for terms like "way", "pipeline", and "process").

## Key Business Findings & Future Roadmap
1. Top Customer Needs & Product Alignment: Across training and test sets, top requests centered on inquiries, consultations, applications/handling, and claims/rewards—specifically cash-back arrival time/status/amount/method, insurance fees and payment methods, policy status/details, auto insurance pricing, invoices, and car-wash locations. Existing, planned, or integrating mini-programs already cover most WeChat needs, whereas activity invitations/participation currently lack cards, low-volume intents (<25) can wait, and pure notifications/consultations fit automated or agent messages better.
2. Next Steps & Takeaways: The team plans to evolve from static conversation analysis toward real-time dynamic message processing and further decompose extraction into specialized sub-models (e.g., separating action, entity, and modifier extraction). Key takeaways include treating LLMs as one tool rather than a default for every problem, designing custom evaluation criteria for unlabeled data, and balancing NLP tooling with prompt engineering.

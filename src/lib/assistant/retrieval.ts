import { CmsKnowledgeItem } from "@/lib/cms/types";

// Common English stopwords to ignore during semantic token matching
const STOPWORDS = new Set([
  "a", "about", "above", "after", "again", "all", "am", "an", "and", "any", "are",
  "as", "at", "be", "because", "been", "before", "being", "below", "between", "both",
  "but", "by", "can", "could", "did", "do", "does", "doing", "down", "during", "each",
  "few", "for", "from", "further", "had", "has", "have", "having", "he", "her",
  "here", "hers", "herself", "him", "himself", "his", "how", "i", "if", "in",
  "into", "is", "it", "its", "itself", "just", "me", "more", "most", "my",
  "myself", "no", "nor", "not", "now", "of", "off", "on", "once", "only",
  "or", "other", "our", "ours", "ourselves", "out", "over", "own", "please", "s",
  "same", "she", "should", "so", "some", "such", "t", "than", "that", "the",
  "their", "theirs", "them", "themselves", "then", "there", "these", "they", "this",
  "those", "through", "to", "too", "under", "until", "up", "very", "was", "we",
  "were", "what", "when", "where", "which", "while", "who", "whom", "why", "will",
  "with", "would", "you", "your", "yours", "yourself", "yourselves", "tell", "give",
  "want", "know", "hello", "hi", "hey", "devraj"
]);

/**
 * Basic word stemmer for common English inflections.
 */
function stemWord(word: string): string {
  if (word.length <= 3) return word;
  if (word.endsWith("ies") && word.length > 4) return word.slice(0, -3) + "y";
  if (word.endsWith("es") && word.length > 4) return word.slice(0, -2);
  if (word.endsWith("s") && !word.endsWith("ss") && word.length > 3) return word.slice(0, -1);
  if (word.endsWith("ing") && word.length > 5) return word.slice(0, -3);
  if (word.endsWith("ed") && word.length > 4) return word.slice(0, -2);
  if (word.endsWith("tion") && word.length > 5) return word.slice(0, -4);
  return word;
}

/**
 * Tokenize and normalize user input query string.
 */
export function tokenizeQuery(query: string): string[] {
  const cleaned = query
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return [];

  const rawTokens = cleaned.split(" ");
  const meaningfulTokens: string[] = [];

  for (const token of rawTokens) {
    if (token.length < 2) continue;
    if (!STOPWORDS.has(token)) {
      meaningfulTokens.push(token);
      const stemmed = stemWord(token);
      if (stemmed !== token && stemmed.length > 2) {
        meaningfulTokens.push(stemmed);
      }
    }
  }

  return Array.from(new Set(meaningfulTokens));
}

export interface RetrievalResult {
  answered: boolean;
  score: number;
  matchedItem?: CmsKnowledgeItem;
  answer: string;
  source?: {
    label: string;
    url: string;
  };
  relatedProjectSlugs: string[];
  suggestions: string[];
}

const DEFAULT_SUGGESTIONS = [
  "What is Devraj's background?",
  "Tell me about NGIT Edu",
  "What are your core tech skills?",
  "How do we collaborate?",
];

const FALLBACK_ANSWER =
  "I don't have verified records on this specific question yet. Devraj's work focuses on Technology Strategy, Full-Stack Architecture, and Ventures like Tecxontechnology and Career Avsar. You can connect with Devraj directly via WhatsApp (+91 79051 43051) or submit an inquiry through our contact form.";

/**
 * Score a knowledge item against query string and extracted tokens.
 */
export function scoreKnowledgeItem(
  item: CmsKnowledgeItem,
  rawQuery: string,
  tokens: string[]
): number {
  if (!item.published) return 0;

  const normalizedQuery = rawQuery.toLowerCase().trim();
  let score = 0;

  // Direct exact phrase matches
  const normalizedTitle = item.title.toLowerCase();
  const normalizedTopic = item.topic.toLowerCase();

  if (normalizedTitle.includes(normalizedQuery) && normalizedQuery.length > 3) {
    score += 40;
  }
  if (normalizedTopic.includes(normalizedQuery) && normalizedQuery.length > 3) {
    score += 35;
  }

  // Alias matching (High confidence)
  for (const alias of item.aliases) {
    const normAlias = alias.toLowerCase();
    if (normAlias === normalizedQuery) {
      score += 50;
      break;
    }
    if (normalizedQuery.includes(normAlias) || normAlias.includes(normalizedQuery)) {
      score += 30;
      break;
    }
  }

  // Token level weighted scoring
  for (const token of tokens) {
    // Title match
    if (normalizedTitle.includes(token)) {
      score += 15;
    }
    // Topic match
    if (normalizedTopic.includes(token)) {
      score += 12;
    }
    // Tag match
    for (const tag of item.tags) {
      const normTag = tag.toLowerCase();
      if (normTag === token || normTag.includes(token)) {
        score += 8;
      }
    }
    // Summary match
    if (item.summary.toLowerCase().includes(token)) {
      score += 5;
    }
    // Body content match
    if (item.content.toLowerCase().includes(token)) {
      score += 2;
    }
  }

  // Add priority weighting (normalized)
  score += Math.min(10, (item.priority || 50) / 10);

  return score;
}

/**
 * Query the knowledge base and return the best grounded response.
 */
export function retrieveAnswer(
  query: string,
  knowledgeBase: CmsKnowledgeItem[],
  threshold = 30
): RetrievalResult {
  const trimmed = (query || "").trim();
  if (!trimmed) {
    return {
      answered: false,
      score: 0,
      answer: "Please ask a question regarding Devraj's experience, ventures, projects, or technical capabilities.",
      relatedProjectSlugs: [],
      suggestions: DEFAULT_SUGGESTIONS,
    };
  }

  const tokens = tokenizeQuery(trimmed);

  // Score all published items
  let bestItem: CmsKnowledgeItem | undefined;
  let highestScore = 0;

  for (const item of knowledgeBase) {
    if (!item.published) continue;
    const itemScore = scoreKnowledgeItem(item, trimmed, tokens);
    if (itemScore > highestScore) {
      highestScore = itemScore;
      bestItem = item;
    }
  }

  // Threshold evaluation
  if (!bestItem || highestScore < threshold) {
    return {
      answered: false,
      score: highestScore,
      answer: FALLBACK_ANSWER,
      source: {
        label: "Contact Devraj Directly",
        url: "/contact",
      },
      relatedProjectSlugs: [],
      suggestions: DEFAULT_SUGGESTIONS,
    };
  }

  // Synthesize contextual suggestions based on matched topic
  const dynamicSuggestions: string[] = [];
  if (bestItem.topic.includes("venture") || bestItem.topic.includes("tecxon")) {
    dynamicSuggestions.push("What is Career Avsar?", "Tell me about NGIT Edu", "How do we collaborate?");
  } else if (bestItem.topic.includes("tech") || bestItem.topic.includes("skill")) {
    dynamicSuggestions.push("What projects have you built?", "What is your approach to architecture?", "Discuss a project");
  } else if (bestItem.topic.includes("pricing") || bestItem.topic.includes("collab")) {
    dynamicSuggestions.push("What is your project timeline?", "How to contact Devraj directly?", "View Case Studies");
  } else {
    dynamicSuggestions.push(...DEFAULT_SUGGESTIONS.slice(0, 3));
  }

  return {
    answered: true,
    score: highestScore,
    matchedItem: bestItem,
    answer: bestItem.content || bestItem.summary,
    source: bestItem.sourceLink
      ? {
          label: bestItem.sourceLabel || "Learn More",
          url: bestItem.sourceLink,
        }
      : undefined,
    relatedProjectSlugs: bestItem.relatedProjectSlugs || [],
    suggestions: dynamicSuggestions,
  };
}

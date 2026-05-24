/** Core content entity — stored as MDX frontmatter + body */
export interface Blueprint {
  slug: string;
  title: string;
  description: string;
  category: string;
  vertical: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  tools: string[];
  estimatedTime: string;
  outcomes: string[];
  publishedAt: string;
  updatedAt: string;
  featured: boolean;
}

/** Newsletter subscriber */
export interface Subscriber {
  id: string;
  email: string;
  subscribedAt: string;
  status: "active" | "unsubscribed";
  source?: string;
}

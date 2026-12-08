import { getAllPostSummaries, getAllTopics } from "@/lib/posts";
import { WritingIndex } from "@/components/WritingIndex";

export default function HomePage() {
  const posts = getAllPostSummaries();
  const topics = getAllTopics(posts);

  return <WritingIndex posts={posts} topics={topics} />;
}

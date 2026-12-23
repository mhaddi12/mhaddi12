import edits from "./article-edits.json";

// Reviewed revisions are stored in Git without overwriting database content.
// A subsequent edit in the existing blog API takes precedence over this revision.
export const editorialDate = "2026-12-23T18:00:00.000Z";
export const featuredWriting = edits;

export function editedArticle<T extends { slug: string; title: string; excerpt: string; content?: string; tags: string[]; updatedAt?: Date }>(post: T) {
  const edit = edits.find(item => item.slug === post.slug);
  const laterEdit = post.updatedAt && new Date(post.updatedAt).getTime() > new Date(editorialDate).getTime();
  return edit && !laterEdit ? { ...post, title: edit.title, excerpt: edit.excerpt, content: edit.content, tags: edit.tags, editorialModified: editorialDate } : { ...post, editorialModified: undefined };
}

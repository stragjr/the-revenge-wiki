// Makes <ArticleMeta> usable in every article without an import.
import MDXComponents from '@theme-original/MDXComponents';
import ArticleMeta from '@site/src/components/ArticleMeta';

export default {...MDXComponents, ArticleMeta};

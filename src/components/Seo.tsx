// =====================================================================
// SEO: title, description and social preview of each page.
// React 19 moves these tags to the <head> by itself, wherever they are written.
// The data-seo attribute is used at startup (main.tsx): prerendered pages already contain
// these tags, and they must be removed before React inserts them again (or they would be doubled).
// =====================================================================
import { useLocation } from 'react-router';
import { SITE_NAME, SITE_URL } from '../site';

type Props = {
  title: string; // full title of the tab
  description: string; // 1-2 sentences, shown in search results and previews
  image?: string; // path of the preview image
  noindex?: boolean; // pages that should not be indexed (e.g. not found)
};

export function Seo({ title, description, image = '/og-image.png', noindex }: Props) {
  const { pathname } = useLocation();
  const url = SITE_URL ? SITE_URL + pathname : undefined;
  const imageUrl = SITE_URL + image; // without a domain it stays a relative path

  return (
    <>
      <title data-seo="">{title}</title>
      <meta data-seo="" name="description" content={description} />
      {noindex && <meta data-seo="" name="robots" content="noindex" />}
      {url && <link data-seo="" rel="canonical" href={url} />}

      {/* Preview for LinkedIn, WhatsApp, Slack... (Open Graph) and for X (Twitter card) */}
      <meta data-seo="" property="og:type" content="website" />
      <meta data-seo="" property="og:site_name" content={SITE_NAME} />
      <meta data-seo="" property="og:title" content={title} />
      <meta data-seo="" property="og:description" content={description} />
      <meta data-seo="" property="og:image" content={imageUrl} />
      <meta data-seo="" property="og:image:width" content="1200" />
      <meta data-seo="" property="og:image:height" content="630" />
      {url && <meta data-seo="" property="og:url" content={url} />}
      <meta data-seo="" name="twitter:card" content="summary_large_image" />
    </>
  );
}

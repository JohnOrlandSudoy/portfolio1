interface MetaProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

export const updateMetaTags = ({ title, description, image, url }: MetaProps) => {
  if (title) {
    document.title = title;
    updateMetaTag('og:title', title);
    updateMetaTag('twitter:title', title);
  }

  if (description) {
    updateMetaTag('description', description);
    updateMetaTag('og:description', description);
    updateMetaTag('twitter:description', description);
  }

  if (image) {
    updateMetaTag('og:image', image);
    updateMetaTag('twitter:image', image);
  }

  if (url) {
    updateMetaTag('og:url', url);
    updateMetaTag('twitter:url', url);
  }
};

const updateMetaTag = (property: string, content: string) => {
  let selector = `meta[name="${property}"]`;
  let element = document.querySelector(selector);

  if (!element) {
    selector = `meta[property="${property}"]`;
    element = document.querySelector(selector);
  }

  if (element) {
    element.setAttribute('content', content);
  } else {
    const meta = document.createElement('meta');
    if (property.startsWith('og:') || property.startsWith('twitter:')) {
      meta.setAttribute('property', property);
    } else {
      meta.setAttribute('name', property);
    }
    meta.setAttribute('content', content);
    document.head.appendChild(meta);
  }
};
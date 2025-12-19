export function collectSiteData() {
  const siteData = {
    title: document.title,
    url: window.location.href,
    content: '',
    navigation: [] as string[],
    features: [] as string[]
  };

  // Collect main content
  const mainContent = document.querySelector('main') || document.body;
  const textContent = mainContent.textContent || '';
  siteData.content = textContent.replace(/\s+/g, ' ').trim().slice(0, 2000);

  // Collect navigation items
  const navLinks = document.querySelectorAll('nav a, [role="navigation"] a');
  navLinks.forEach(link => {
    const text = link.textContent?.trim();
    if (text && text.length > 0) {
      siteData.navigation.push(text);
    }
  });

  // Collect headings as features
  const headings = document.querySelectorAll('h1, h2, h3');
  headings.forEach(heading => {
    const text = heading.textContent?.trim();
    if (text && text.length > 0) {
      siteData.features.push(text);
    }
  });

  return siteData;
}
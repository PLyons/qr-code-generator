/**
 * Formats a URL by adding protocol if missing
 */
export const formatUrl = (url: string): string => {
  if (!url.trim()) return '';
  
  // Add protocol if missing
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return 'https://' + url;
  }
  return url;
};

/**
 * Validates if a string is a valid URL format
 */
export const isValidUrl = (url: string): boolean => {
  try {
    const formattedUrl = formatUrl(url);
    new URL(formattedUrl);
    return true;
  } catch {
    return false;
  }
};

/**
 * Extracts domain from URL
 */
export const extractDomain = (url: string): string => {
  try {
    const formattedUrl = formatUrl(url);
    return new URL(formattedUrl).hostname;
  } catch {
    return '';
  }
};
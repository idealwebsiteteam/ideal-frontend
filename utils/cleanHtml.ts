export default function cleanHtml(htmlString: string): string {
    // First, replace special HTML entities
    const decodedString = htmlString
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&mdash;/g, '—');

    // Remove all HTML tags
    const cleanText = decodedString.replace(/<[^>]*>/g, '');

    // Remove extra whitespace
    return cleanText.trim().replace(/\s+/g, ' ');
}
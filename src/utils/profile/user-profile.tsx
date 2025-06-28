interface UrlDisplayData {
    cleanUrl: string;
    displayName: string;
    platform?: string;
    icon?: string;
}

/**
 * Maps known domains to their platform names and preferred display formats
 */
const PLATFORM_MAPPING: Record<string, { name: string; icon?: string }> = {
    'youtube.com': { name: 'YouTube' },
    'instagram.com': { name: 'Instagram' },
    'twitter.com': { name: 'Twitter' },
    'x.com': { name: 'X' },
    'facebook.com': { name: 'Facebook' },
    'linkedin.com': { name: 'LinkedIn' },
    'tiktok.com': { name: 'TikTok' },
    'spotify.com': { name: 'Spotify' },
    'soundcloud.com': { name: 'SoundCloud' },
    'twitch.tv': { name: 'Twitch' },
    'discord.com': { name: 'Discord' },
    'github.com': { name: 'GitHub' },
    'vimeo.com': { name: 'Vimeo' },
    'pinterest.com': { name: 'Pinterest' },
    'snapchat.com': { name: 'Snapchat' },
    'reddit.com': { name: 'Reddit' },
    'medium.com': { name: 'Medium' },
    'substack.com': { name: 'Substack' },
    'patreon.com': { name: 'Patreon' },
};

/**
 * Cleans and formats a URL for display
 * @param url - The raw URL string (potentially with @ prefix)
 * @returns Formatted URL data for display
 */
export function formatUrlForDisplay(url: string): UrlDisplayData {
    // Remove @ prefix if present
    const cleanUrl = url.startsWith('@') ? url.slice(1) : url;
    
    let displayName = cleanUrl;
    let platform: string | undefined;
    
    try {
        const urlObj = new URL(cleanUrl);
        const hostname = urlObj.hostname.toLowerCase().replace('www.', '');
        
        // Check if it's a known platform
        const platformData = PLATFORM_MAPPING[hostname];
        
        if (platformData) {
            platform = platformData.name;
            displayName = platformData.name;
        } else {
            // For unknown domains, just show the clean domain name
            displayName = hostname;
        }
        
    } catch (error) {
        // If URL parsing fails, try to extract domain from string
        const domainMatch = cleanUrl.match(/(?:https?:\/\/)?(?:www\.)?([^\/\?]+)/);
        if (domainMatch) {
            displayName = domainMatch[1];
        } else {
            // Last resort: use the original string
            displayName = cleanUrl;
        }
    }
    
    return {
        cleanUrl,
        displayName,
        platform,
    };
}

/**
 * Formats an array of URLs for display, limiting to maxUrls
 * @param urls - Array of URL strings
 * @param maxUrls - Maximum number of URLs to return (default: 5)
 * @returns Array of formatted URL data
 */
export function formatUrlsForDisplay(urls: string[], maxUrls: number = 5): UrlDisplayData[] {
    return urls.slice(0, maxUrls).map(formatUrlForDisplay);
}

/**
 * Validates if a string is a valid URL
 * @param url - The URL string to validate
 * @returns boolean indicating if the URL is valid
 */
export function isValidUrl(url: string): boolean {
    try {
        const cleanUrl = url.startsWith('@') ? url.slice(1) : url;
        new URL(cleanUrl);
        return true;
    } catch {
        return false;
    }
}

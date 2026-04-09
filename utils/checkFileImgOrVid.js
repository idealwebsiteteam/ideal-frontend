export default function checkFileType(filename) {
    // Define arrays of image and video file extensions
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff', 'webp'];
    const videoExtensions = ['.mp4', '.mov', '.avi', '.mkv', '.flv', '.wmv'];

    // Convert the filename to lower case to make the check case insensitive
    const lowerFilename = filename?.toLowerCase();

    // Check for image extensions
    for (const ext of imageExtensions) {
        if (lowerFilename?.endsWith(ext)) {
            return 'Image';
        }
    }

    // Check for video extensions
    for (const ext of videoExtensions) {
        if (lowerFilename?.endsWith(ext)) {
            return 'Video';
        }
    }

    return 'Unknown';
}  
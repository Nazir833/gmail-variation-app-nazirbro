
import { GeneratedEmail } from '../types';

const GMAIL_DOMAIN = "@gmail.com";

/**
 * Generates a set of unique Gmail variations based on dot insertion and letter casing.
 * Gmail addresses ignore dots and are case-insensitive, but this generator creates
 * visually distinct addresses as per user request.
 *
 * @param baseEmail The base Gmail address (e.g., "johndoe@gmail.com").
 * @param count The target number of variations to generate (e.g., 50, 100, 200).
 * @returns An array of GeneratedEmail objects.
 */
export function generateGmailVariations(baseEmail: string, count: number): GeneratedEmail[] {
  const parts = baseEmail.split('@');
  if (parts.length !== 2 || parts[1].toLowerCase() !== "gmail.com") {
    return []; // Not a valid Gmail address or doesn't match the required domain.
  }

  const baseLocalPart = parts[0].toLowerCase().replace(/\./g, ''); // Clean original local part of dots
  if (baseLocalPart.length === 0) {
    return []; // Empty local part after cleaning
  }

  const generatedSet = new Set<string>();

  // Helper to apply random casing
  const applyRandomCasing = (text: string): string => {
    let cased = '';
    for (let i = 0; i < text.length; i++) {
      cased += Math.random() < 0.5 ? text[i].toLowerCase() : text[i].toUpperCase();
    }
    return cased;
  };

  // Helper to insert random dots
  const insertRandomDots = (text: string, maxDots: number): string => {
    if (text.length <= 1 || maxDots === 0) return text;

    let currentText = text.split('');
    let dotPositions: number[] = [];
    const actualDotsToInsert = Math.floor(Math.random() * (maxDots + 1)); // 0 to maxDots

    for (let i = 0; i < actualDotsToInsert; i++) {
      let position;
      let attempts = 0;
      // Find a valid position for a dot, avoiding consecutive dots or dots at start/end
      do {
        position = Math.floor(Math.random() * (currentText.length - 1)) + 1; // Between chars
        attempts++;
        if (attempts > 100) break; // Safety break for very short strings or high dot density
      } while (
        dotPositions.includes(position) ||
        dotPositions.includes(position - 1)
      );

      if (attempts <= 100) {
        currentText.splice(position, 0, '.');
        dotPositions.push(position);
        // Adjust subsequent dot positions if they are after the inserted dot
        for(let k = i + 1; k < dotPositions.length; k++) {
            if (dotPositions[k] >= position) dotPositions[k]++;
        }
      }
    }
    return currentText.join('');
  };

  // Generate variations until the count is met
  let iteration = 0;
  const maxIterations = count * 10; // Prevent infinite loops for short local parts

  while (generatedSet.size < count && iteration < maxIterations) {
    iteration++;

    // Always add at least the clean local part in various casings
    generatedSet.add(baseLocalPart.toLowerCase());
    generatedSet.add(baseLocalPart.toUpperCase());
    if (baseLocalPart.length > 0) {
      generatedSet.add(baseLocalPart.charAt(0).toUpperCase() + baseLocalPart.slice(1).toLowerCase());
    }

    // Generate with random dots and then apply random casing
    const dottedPart = insertRandomDots(baseLocalPart, Math.min(baseLocalPart.length - 1, 3)); // Max 3 dots

    // Generate with random casing for the dotted part
    generatedSet.add(applyRandomCasing(dottedPart));
  }

  // Ensure unique elements by using a Set, then slice to exact count
  const finalEmails = Array.from(generatedSet).slice(0, count);

  return finalEmails.map(emailPrefix => ({
    id: `${emailPrefix}${GMAIL_DOMAIN}`, // Use full email as ID for uniqueness across sessions too
    address: `${emailPrefix}${GMAIL_DOMAIN}`,
    copyCount: 0,
  }));
}

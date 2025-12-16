import { Button, Card } from '@practice/ui';
import { formatDate, slugify } from '@practice/utils';

// Example usage demonstrating cross-package imports
export function App() {
  const today = formatDate(new Date());
  const pageSlug = slugify('Welcome to the Practice App');

  console.log(`Today: ${today}`);
  console.log(`Page slug: ${pageSlug}`);

  return null; // This would be a real React app
}

// Re-export for demonstration
export { Button, Card, formatDate, slugify };

/**
 * Root page — redirects to the default locale.
 * next-intl middleware handles the actual locale detection,
 * but this catches any case where the root path is accessed.
 */
import { permanentRedirect } from 'next/navigation';

export default function RootPage() {
  permanentRedirect('/en');
}

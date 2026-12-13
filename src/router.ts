import { Link as RouterLink, Navigate as RouterNavigate } from 'react-router';
import { Path, Params } from './routes';

// Export standard React Router components with type safety
export const Link = RouterLink;
export const Navigate = RouterNavigate;

// Export types
export type { Path, Params };

;window.__airoRenderReceipts?.evaluated("/src/router.ts","8b6bbf3b67506481d1f146811653c701cba799d4d923b59813ed2e7556338eb9");
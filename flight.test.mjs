// Preserve the repository's established verification command for the new landing.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
require('./tests/landing.cjs');
require('./tests/projects.cjs');

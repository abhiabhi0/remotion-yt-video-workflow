// Regenerates the Remotion composition registry from public/<project>/<video>/config.json.
// Never overwrites existing production files.
import { generateRegistry } from './generate-registry.mjs';

const res = generateRegistry();
console.log(`Initialized registry (${res.registered}/${res.total} compositions).`);

import { formatDate, randomId, delay } from '@practice/utils';

// Simulated API handler
export async function handleRequest() {
  const requestId = randomId();
  const timestamp = formatDate(new Date());

  console.log(`[${timestamp}] Request ${requestId} received`);

  await delay(100);

  return {
    id: requestId,
    timestamp,
    message: 'Hello from the API!',
  };
}

// Example invocation
handleRequest().then(console.log);

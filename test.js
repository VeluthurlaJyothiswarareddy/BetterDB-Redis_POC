const redis = require('redis');
const client = redis.createClient({ url: 'redis://localhost:6379' });

async function runPOC() {
  await client.connect();

  console.log('Starting heavy traffic simulation...');

  // Continuous loop to create heavy traffic
  setInterval(async () => {
    try {
      // Simulate setting a lot of keys (heavy write traffic)
      for (let i = 0; i < 1000; i++) {
        const key = `weather:city:${Date.now()}:${i}`;
        await client.set(key, JSON.stringify({ temp: Math.random() * 40, status: 'Sunny' }), {
          EX: 300 // Expire in 5 minutes
        });
      }
      console.log('Set 1000 keys');

      // Simulate reading some keys (read traffic)
      const keys = await client.keys('weather:city:*');
      if (keys.length > 5000) {
        // Delete old keys to prevent unlimited growth (delete traffic)
        const keysToDelete = keys.slice(0, 2000);
        await client.del(keysToDelete);
        console.log(`Deleted ${keysToDelete.length} old keys`);
      }

      console.log(`Total keys in DB: ${keys.length}`);
    } catch (error) {
      console.error('Error in traffic simulation:', error);
    }
  }, 1000); // Run every second

  // Keep the process running
  process.on('SIGINT', async () => {
    console.log('Shutting down...');
    await client.quit();
    process.exit(0);
  });
}

runPOC();
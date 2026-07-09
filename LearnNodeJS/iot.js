const { pipeline } = require('stream/promises');

async function startIoTPipeline() {
  const source    = new SensorDataStream();
  const processor = new SensorPacketProcessor();
  const writer    = new DatabaseWriter();

  console.log('IoT pipeline starting...');

  try {
    // pipeline() does three critical things:
    // 1. Connects all streams in sequence
    // 2. Handles backpressure automatically between each pair
    // 3. Cleans up all streams if ANY of them errors or finishes
    await pipeline(source, processor, writer);
    
    console.log(`Pipeline complete. Total writes: ${writer.writeCount}`);
  } catch (err) {
    console.error('Pipeline failed:', err);
    // All streams are automatically destroyed on error — no resource leaks
  }
}

startIoTPipeline();
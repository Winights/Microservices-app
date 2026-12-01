export const KAFKA_SERVICE = 'KAFKA_SERVICE';

export const KAFKA_BROKER =
  process.env.KAFKA_BROKER || 'localhost:29092';

export const KAFKA_CONSUMER_GROUP = 'transaction-service';
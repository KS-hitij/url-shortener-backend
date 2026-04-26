// shared/rateLimiter.ts

import { rateLimit } from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
import { RedisClientType } from 'redis';

export const createLimiters = (redisClient: RedisClientType) => {

    const baseLimiter = rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 30,
        standardHeaders: true,
        legacyHeaders: false,
        store: new RedisStore({
            sendCommand: (...args: string[]) => redisClient.sendCommand(args)
        })
    });

    const authLimiter = rateLimit({
        windowMs: 1 * 60 * 1000,
        limit: 5,
        standardHeaders: true,
        legacyHeaders: false,
        store: new RedisStore({
            sendCommand: (...args: string[]) => redisClient.sendCommand(args)
        })
    });

    return { baseLimiter, authLimiter };
};
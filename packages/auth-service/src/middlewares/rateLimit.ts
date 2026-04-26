import { rateLimit } from 'express-rate-limit';
import { createClient } from "redis";
import { RedisStore } from 'rate-limit-redis';

const redis = createClient({
    url: process.env.REDIS_URL!
});
await redis.connect();



const authLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    store: new RedisStore({
        sendCommand: (...args: string[]) => redis.sendCommand(args)
    }),
    skip: (req) => {
        return req.ip === "::1" || req.ip === "127.0.0.1"
    }
})

export default authLimiter;
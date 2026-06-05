## Benchmark
```
$ npm run benchmark

> test@1.0.0 benchmark
> ts-node benchmark.ts

Native Map (String Key) - Set x 6,560 ops/sec ±0.11% (90 runs sampled)
LowLevelCoordinateMap - Set x 62,419 ops/sec ±0.08% (91 runs sampled)
Native Map (String Key) - Get x 17,283 ops/sec ±0.12% (91 runs sampled)
LowLevelCoordinateMap - Get x 66,876 ops/sec ±0.10% (89 runs sampled)
Fastest is LowLevelCoordinateMap - Get
```

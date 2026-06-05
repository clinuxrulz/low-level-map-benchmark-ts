import Benchmark from 'benchmark';
import { LowLevelCoordinateMap } from './low-level-map';

const suite = new Benchmark.Suite();

// Prepare test data
const ITERATIONS = 1000;
const testData: [number, number, number, number][] = [];
for (let i = 0; i < ITERATIONS; i++) {
    testData.push([
        Math.floor(Math.random() * 1000),
        Math.floor(Math.random() * 1000),
        Math.floor(Math.random() * 1000),
        i
    ]);
}

// Native Map setup (requires stringifying or object keys for coordinates)
// We'll use a string key for the Native Map as it's a common pattern for 3D coordinates.
const nativeMap = new Map<string, number>();
const nativeMapObj = new Map<{x: number, y: number, z: number}, number>(); // This is usually bad because of object identity

// LowLevelCoordinateMap setup
const lowLevelMap = new LowLevelCoordinateMap<number>(2048);

suite
    .add('Native Map (String Key) - Set', () => {
        for (const [x, y, z, v] of testData) {
            nativeMap.set(`${x},${y},${z}`, v);
        }
    })
    .add('LowLevelCoordinateMap - Set', () => {
        for (const [x, y, z, v] of testData) {
            lowLevelMap.set(x, y, z, v);
        }
    })
    .add('Native Map (String Key) - Get', () => {
        for (const [x, y, z] of testData) {
            nativeMap.get(`${x},${y},${z}`);
        }
    })
    .add('LowLevelCoordinateMap - Get', () => {
        for (const [x, y, z] of testData) {
            lowLevelMap.get(x, y, z);
        }
    })
    .on('cycle', (event: any) => {
        console.log(String(event.target));
    })
    .on('complete', function(this: any) {
        console.log('Fastest is ' + this.filter('fastest').map('name'));
    })
    .run({ async: true });

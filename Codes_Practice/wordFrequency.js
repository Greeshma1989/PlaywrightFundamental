
const input = require('fs').readFileSync(0, 'utf8').trim();

const words = input.toLowerCase().split(/\s+/);

const map = new Map();

for (const word of words) {
    map.set(word, (map.get(word) || 0) + 1);
}

const result = [...map.entries()].sort((a, b) => {
    if (b[1] !== a[1]) {
        return b[1] - a[1];
    }

    return a[0].localeCompare(b[0]);
});

console.log(result.flat().join(' '));

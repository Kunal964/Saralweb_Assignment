# Merge Discontinuous Time Ranges

### 📘 Problem Description
This Node.js module merges overlapping or closely spaced time ranges into continuous intervals based on a given threshold.

### 🧩 Example
**Input:**
```js
const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold = 200;

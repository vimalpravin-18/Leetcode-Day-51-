/**
 * @param {number[][]} points
 * @return {number}
 */
var numberOfPairs = function(points) {
  // Sort by x asc, y desc for same x
  points.sort((a, b) => (a[0] - b[0]) || (b[1] - a[1]));

  let ans = 0;
  const n = points.length;

  for (let i = 0; i < n; i++) {
    const yi = points[i][1];
    let maxY = -Infinity; // best (largest) y we've already paired to the right
    for (let j = i + 1; j < n; j++) {
      const yj = points[j][1];
      // Candidate B must be at or below A in y
      if (yj <= yi && yj > maxY) {
        ans++;
        maxY = yj; // blocks any deeper point that would be enclosed
      }
    }
  }
  return ans;
};

// Line endings never count, so a Windows \r\n matches a \n.
const unifyLineEnds = (text) => text.replace(/\r\n?/g, "\n");

// Exact, but one final newline is forgiven, or every println would fail.
const exact = (text) => unifyLineEnds(text).replace(/\n$/, "");

function outputMatches(actual, expected) {
   return exact(actual) === exact(expected);
}

module.exports = { outputMatches };

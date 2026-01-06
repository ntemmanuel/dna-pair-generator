function pairElement(str) {
  let result = [];
  for (let i = 0; i < str.length; i++) {
    if (str[i] === 'A') {
      result.push([str[i], 'T']);
    }
    if (str[i] === 'T') {
      result.push([str[i], 'A']);
    }

    if (str[i] === 'C') {
      result.push([str[i], 'G']);
    }
    if (str[i] === 'G') {
      result.push([str[i], 'C']);
    }
  }
  return result;
}

console.log(pairElement('ATCGA'));

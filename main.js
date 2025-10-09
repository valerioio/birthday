import * as d3 from "d3";

function birthday() {
  const probabilities = [0];

  for (let i = 2; i <= 366; i++) {
    probabilities.push(
      100 - (100 - probabilities.at(-1)) * (366 - (i - 1)) / 366,
    );
  }

  return probabilities;
}

function drawChart(data, filename) {
  const width = 500;
  const height = 250;

  const x = d3.scaleBand()
    .domain(d3.range(data.length).map(String))
    .range([0, width]);

  const y = d3.scaleLinear()
    .domain([0, d3.max(data)])
    .range([height, 0]);

  const svg = `
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">

${
    data.map((d, i) =>
      `<rect x="${x(String(i))}" y="${y(d)}" width="${x.bandwidth()}" height="${
        height - y(d)
      }" fill="steelblue"></rect>`
    ).join("\n")
  }

</svg>
`;

  Deno.writeTextFileSync(filename, svg);
}

drawChart(birthday(), "birthday.svg")
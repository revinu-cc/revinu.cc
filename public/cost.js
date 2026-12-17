// All amounts are cents per attempt. One accepted offer pays 100 cents.
export function estimate(seconds, acceptedPerTen) {
  const review = seconds * 2000 / 3600;
  const revenue = acceptedPerTen * 10;
  const margin = revenue - 5 - review;
  return {
    review: review.toFixed(1),
    margin: margin.toFixed(1),
    missed: 100 - revenue,
    limit: Math.round((revenue - 5) * 3600 / 2000),
    loss: margin < 0
  };
}

export function update(slip) {
  const seconds = slip.elements.seconds.valueAsNumber;
  const accepted = slip.elements.accepted.valueAsNumber;
  const result = estimate(seconds, accepted);
  slip.elements.time.value = seconds + ' s';
  slip.elements.rate.value = accepted + ' of 10';
  slip.elements.missed.value = result.missed + '¢';
  slip.elements.review.value = result.review + '¢';
  slip.elements.margin.value = result.margin + '¢';
  slip.elements.limit.value = result.limit < 0 ? 'No break-even' : result.limit + ' s to break even';
  slip.classList.toggle('loss', result.loss);
  slip.style.setProperty('--missed', result.missed + '%');
  slip.style.setProperty('--review', result.review + '%');
}

export function calculatePriority(n: any) {
  let score = 0;

  if (n.dueDate) {
    const today = new Date();
    const due = new Date(n.dueDate);
    const diff = (due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);

    if (diff <= 1) score += 50;
    else if (diff <= 3) score += 30;
    else if (diff <= 7) score += 20;
  }

  const weights: any = {
    fee: 45,
    result: 40,
    placement: 35,
    exam: 30
  };

  score += weights[n.type] || 10;

  return score;
}
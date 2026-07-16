// Snack Shack — pricing
// The ONE place order math lives. Each feature adds a rule below the anchor:
// adjust `total`, then push a { id, label, amount } line so the receipt can show it.

function calculateTotal(order) {
  order.lines = [];

  let total = 0;

  for (const item of order.items) {
    total += item.price;
  }

  order.subtotal = total;

  // === PRICING RULES — add your rule directly below this line ===
  const tip = Math.min(Math.max(order.tip || 0, 0), 2);

  total += tip;
  order.lines.push({ id: "tip-line", label: "Tip", amount: tip });

  const tax = Math.round(total * 0.13 * 100) / 100;
  total += tax;
  order.lines.push({ id: "tax-line", label: "Tax", amount: tax });

  // Apply a $2 discount when the order contains 3 or more items
  if (order.items.length >= 3) {
    total -= 2;

    order.lines.push({
      id: "discount-line",
      label: "Discount",
      amount: -2
    });
  }

  return Math.round(total * 100) / 100;
}

module.exports = { calculateTotal };
export interface CodeSnippet {
  id: string;
  original: string;
  modified: string;
}
export const PRACTICE_SNIPPET: CodeSnippet = {
  id: 'PRACTICE',
  original: `function greet(user) {
  if (user) {
    return "Hello, " + user + "!";
  } else {
    return "Hello, guest!";
  }
}`,
  modified: `function greetUser(name) {
  if (!name) {
    return "Hello, guest!";
  }
  return \`Hello, \${name}!\`;
}`,
};

export const SNIPPETS: CodeSnippet[] = [
  {
    // Pair 1: Ugly → Neutral
    id: 'A',
    original: `function calc(d) {
  var t = 0;
  for (var i = 0; i < d.length; i++) {
    if (d[i] != null) {
      if (d[i].p > 0) {
        if (d[i].s == true) {
          t += d[i].p * 0.85;
        } else {
          t += d[i].p;
        }
      }
    }
  }
  if (t > 100) { return t * 0.9; }
  return t;
}`,
    modified: `function calculateTotal(items) {
  let total = 0;

  for (const item of items) {
    if (!item || item.price <= 0) continue;

    const price = item.onSale ? item.price * 0.85 : item.price;
    total += price;
  }

  if (total > 100) {
    return total * 0.9;
  }
  return total;
}`,
  },
  {
    // Pair 2: Pretty → Neutral
    id: 'B',
    original: `const SALE_DISCOUNT = 0.85;
const BULK_THRESHOLD = 100;
const BULK_DISCOUNT = 0.9;

/**
 * Returns the final total for a list of items,
 * applying sale and bulk discounts where applicable.
 */
function calculateTotal(items) {
  const subtotal = items
    .filter(item => item?.price > 0)
    .reduce((sum, item) => (
      sum + (item.onSale ? item.price * SALE_DISCOUNT : item.price)
    ), 0);

  return subtotal > BULK_THRESHOLD ? subtotal * BULK_DISCOUNT : subtotal;
}`,
    modified: `function calculateTotal(items) {
  let total = 0;

  for (const item of items) {
    if (!item || item.price <= 0) continue;

    const price = item.onSale ? item.price * 0.85 : item.price;
    total += price;
  }

  if (total > 100) {
    return total * 0.9;
  }
  return total;
}`,
  },
  {
    // Pair 3: Neutral → Ugly
    id: 'C',
    original: `function validateUser(user) {
  if (!user.name || user.name.length < 2) {
    return { valid: false, error: "Name is too short" };
  }

  if (!user.email || !user.email.includes("@")) {
    return { valid: false, error: "Invalid email" };
  }

  if (user.age < 18) {
    return { valid: false, error: "Must be 18 or older" };
  }

  return { valid: true };
}`,
    modified: `function validateUser(u) {
  var r = {};
  if (u.name) {
    if (u.name.length >= 2) {
      if (u.email) {
        if (u.email.indexOf("@") > -1) {
          if (u.age >= 18) {
            r.valid = true;
          } else {r.valid=false;r.error="Must be 18 or older";}
        } else {r.valid=false;r.error="Invalid email";}
      } else {r.valid=false;r.error="Invalid email";}
    } else {r.valid=false;r.error="Name is too short";}
  } else {r.valid=false;r.error="Name is too short";}
  return r;
}`,
  },
  {
    // Pair 4: Neutral → Pretty
    id: 'D',
    original: `function getOrderSummary(order) {
  let summary = "Order #" + order.id + "\\n";
  summary += "Customer: " + order.customer + "\\n";

  let total = 0;
  for (let i = 0; i < order.items.length; i++) {
    total += order.items[i].price * order.items[i].qty;
  }

  if (order.discount) {
    total = total - (total * order.discount);
  }
  summary += "Total: $" + total.toFixed(2);
  return summary;
}`,
    modified: `/**
 * Builds a formatted summary for an order,
 * including customer details and the final discounted total.
 */
function getOrderSummary(order) {
  const subtotal = order.items.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );

  const total = order.discount
    ? subtotal * (1 - order.discount)
    : subtotal;

  return [
    \`Order #\${order.id}\`,
    \`Customer: \${order.customer}\`,
    \`Total: $\${total.toFixed(2)}\`
  ].join("\\n");
}`,
  },
];

export const EXPOSURE_TIMES = [null, 2000, 1500, 750];
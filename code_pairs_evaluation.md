# Code Pairs — CBM & Cognitive Complexity Evaluation

## Pair 1 — Ugly → Neutral

**Task:** Filter and sum prices from a product list, applying discounts.

### Original (Ugly)

```javascript
function calc(d) {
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
}
```

### Modified (Neutral)

```javascript
function calculateTotal(items) {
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
}
```

### Metric Evaluation

| Metric | Original (Ugly) | Modified (Neutral) |
|---|---|---|
| Simplicity (SMM) | Low — 4 levels of nesting, many alignment points | Moderate — 2 levels max |
| Number of Conditionals | 5 nested `if`s | 3, flatter |
| Regularity | Low — inconsistent spacing, inline return | Moderate — consistent |
| Naming (Textual) | `d`, `t`, `i`, `p`, `s` — pure antipatterns | `items`, `total`, `price`, `onSale` |
| Cognitive Complexity | High (~15) — nesting increments +1 to +5 | Moderate (~6) — guard clause flattens nesting |
| Magic Numbers | 3 (`0.85`, `100`, `0.9`) | Same 3 — retained in neutral |

**Notes:** The ugly version triggers immediate visual *chaos* via deep nesting and cryptic single-letter names. The neutral version is readable but retains magic numbers and imperative style — not beautiful, just acceptable.

---

## Pair 2 — Pretty → Neutral

**Task:** Same price calculation as Pair 1, refactored to its most aesthetic form, then degraded to neutral.

### Original (Pretty)

```javascript
const SALE_DISCOUNT = 0.85;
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
}
```

### Modified (Neutral)

```javascript
function calculateTotal(items) {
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
}
```

### Metric Evaluation

| Metric | Original (Pretty) | Modified (Neutral) |
|---|---|---|
| Simplicity (SMM) | High — functional pipeline, minimal alignment points | Moderate — loop adds indentation levels |
| Number of Conditionals | 1 (ternary in reduce) | 3 |
| Comments Area | Present — JSDoc block | Absent |
| Magic Numbers | None — all named constants | 3 magic numbers |
| Regularity | High — consistent indentation, pipeline shape | Moderate |
| Cognitive Complexity | Low (~2) — no breaks in linear flow, no nesting | Moderate (~6) |
| Density | Low — blank lines and comment create breathing room | Higher — more dense |

**Notes:** The pretty version scores high on Simplicity (few alignment points), Comments Area (JSDoc), and structural elegance (functional pipeline). Named constants eliminate magic numbers, directly addressing what the CBM paper flags as structural antipatterns. The neutral degradation removes these signals one by one.

---

## Pair 3 — Neutral → Ugly

**Task:** Validate a user object before processing.

### Original (Neutral)

```javascript
function validateUser(user) {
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
}
```

### Modified (Ugly)

```javascript
function validateUser(u) {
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
}
```

### Metric Evaluation

| Metric | Original (Neutral) | Modified (Ugly) |
|---|---|---|
| Simplicity (SMM) | Moderate — 3 flat guard clauses, few alignment points | Very low — 5 levels of nesting, maximum alignment points |
| Number of Conditionals | 3 | 5 |
| Regularity | Moderate — consistent spacing | Very low — inline braces, missing spaces, collapsed lines |
| Naming (Textual) | `user`, `error`, `valid` | `u`, `r` — linguistic antipatterns |
| Cognitive Complexity | Low (~3) — early returns flatten structure entirely | Very high (~15) — each nesting level adds penalty, no early exits |
| Density | Low | High — collapsed lines, no whitespace |

**Notes:** This is the most diagnostically important pair for the experiment. The structural logic is identical — same inputs, same outputs — but the ugly version maximises visual *chaos* as identified by Shamsolhodaei et al.'s *Chaotic* rejection pattern. The 5-level nesting is the primary Cognitive Complexity driver. The collapsed spacing and single-letter names compound extraneous cognitive load, directly mirroring Fakhoury et al.'s linguistic antipatterns.

---

## Pair 4 — Neutral → Pretty

**Task:** Generate a formatted order summary string.

### Original (Neutral)

```javascript
function getOrderSummary(order) {
  let summary = "Order #" + order.id + "\n";
  summary += "Customer: " + order.customer + "\n";

  let total = 0;
  for (let i = 0; i < order.items.length; i++) {
    total += order.items[i].price * order.items[i].qty;
  }

  if (order.discount) {
    total = total - (total * order.discount);
  }
  summary += "Total: $" + total.toFixed(2);
  return summary;
}
```

### Modified (Pretty)

```javascript
/**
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
    `Order #${order.id}`,
    `Customer: ${order.customer}`,
    `Total: $${total.toFixed(2)}`
  ].join("\n");
}
```

### Metric Evaluation

| Metric | Original (Neutral) | Modified (Pretty) |
|---|---|---|
| Simplicity (SMM) | Moderate — index-based loop adds alignment points | High — no loop variable, no index, minimal alignment points |
| Number of Conditionals | 1 `if` | 1 ternary (same logic, less visual weight) |
| Comments Area | None | JSDoc block present |
| Regularity | Moderate — string concatenation is visually irregular | High — consistent template literals, array join pattern |
| Balance / Symmetry | Low — uneven line lengths, mixed styles | Higher — consistent line widths in the array block |
| Cognitive Complexity | Moderate (~4) — loop + conditional | Low (~2) — reduce replaces loop, ternary is inline |
| Naming | `total` and `summary` reused mutably | `subtotal` and `total` separated — single responsibility per variable |

**Notes:** The neutral→pretty transformation showcases what Maikantis et al. describe as the *first-look* visual improvement. Viewed as a *shape*, the pretty version has a cleaner silhouette: the JSDoc creates breathing room at the top, the `reduce` collapses the loop into two lines, and the array join produces a visually symmetric block. Cognitive Complexity drops because there are no loop-break structures — the functional pipeline is a single linear expression.

---

## Summary Table

| Pair | Direction | Key CBM Driver | Key CC Driver |
|---|---|---|---|
| 1 | Ugly → Neutral | Naming antipatterns + 4-level nesting | Nesting increments (+1 to +5) |
| 2 | Pretty → Neutral | Loss of named constants + comments + functional shape | Introduction of loop + extra conditionals |
| 3 | Neutral → Ugly | Collapsed spacing + 5-level nesting replacing guard clauses | Maximum nesting penalty, no early exits |
| 4 | Neutral → Pretty | JSDoc + reduce replacing loop + symmetric array block | Elimination of loop structure entirely |

---

## Design Rationale

These pairs are designed so that the visual *silhouette* of the code changes measurably between original and modified — which is precisely what the experiment tests: whether participants' **System 1 first-look impression** tracks these objective CBM and Cognitive Complexity signals.

Pairs 1 and 4 anchor the two ends of the spectrum (ugly and pretty as the *starting* state), while Pairs 2 and 3 test the **anchoring direction** — whether a positive or negative initial impression persists when the code is degraded or improved respectively. All four pairs use **functionally equivalent logic** to isolate the aesthetic signal from the semantic content, following the same methodology as Maikantis et al.'s 20-chunk study.
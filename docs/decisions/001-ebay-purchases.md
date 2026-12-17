# D001 — Customers complete purchases on eBay

Accepted · Recorded 2026-12-17 from the [blueprint, §§3, 7–8](../../BLUEPRINT.md).

The merchant already sells on eBay. Weby gives customers a branded way to browse the same goods and gives the merchant control over how they are presented. The product detail page sends the customer to the corresponding eBay listing to buy.

This keeps checkout and payment handling on eBay. It also makes reliable listing links and current availability essential. Weby must preserve local categories, visibility and featured selections during imports without writing those choices back to eBay.

Developer access delays affect how we obtain listing data. They do not change the purchase flow. Revisit this decision if the merchant wants Weby to take orders directly.

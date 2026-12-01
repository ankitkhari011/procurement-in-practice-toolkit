export const products = {
  risk: ['Single-Source Risk & Continuity Kit', '04', 'Screen coverage against the earliest qualified recovery date.', [
    ['Usable stock (units)', 600], ['Daily demand (units)', 100], ['Days to qualified recovery', 11], ['Alternate qualification confirmed', false]
  ], (stock, demand, recovery, confirmed) => {
    if (!demand) return ['Review required', 'Enter positive demand to estimate stock cover.'];
    const cover = stock / demand;
    return [recovery > cover || !confirmed ? 'Escalate exposure' : 'Coverage aligns with recovery estimate', 'Stock cover: ' + fmt(cover) + ' days. Estimated gap: ' + fmt(Math.max(0, recovery - cover)) + ' days. ' + (confirmed ? 'Alternate qualification confirmed.' : 'Verify alternate qualification and tooling.')];
  }, 'Map the part, current site and alternate site. Ask the supplier to confirm tooling, approval lead time and transit. Assign one owner to the largest gap.'],
  cutover: ['Logistics Cutover Readiness Kit', '06', 'Decide whether the new logistics route is ready for its first shipment.', [
    ['Order integration passed', true], ['Dispatch rehearsal passed', true], ['Receiving evidence accepted', false], ['Rollback route tested', true], ['Decision owner assigned', true]
  ], (...checks) => [checks.every(Boolean) ? 'Ready for decision owner review' : 'Hold cutover', (checks.length - checks.filter(Boolean).length) + ' required gate(s) open.'], 'Record proof and owners for order ingestion, dispatch, receiving and rollback. Re-run failed gates using the same acceptance criteria.'],
  source: ['SAP Purchasing Source & PR-to-PO Kit', '07', 'Check source validity, approval and commercial readiness before conversion.', [
    ['Requested delivery date', '2026-12-18'], ['Source valid from', '2026-11-01'], ['Source valid through', '2026-12-15'], ['Material, plant and purchasing data verified', true], ['PR approval confirmed', true], ['Commercial terms match', true]
  ], (delivery, start, end, master, approved, terms) => {
    if (start > end) return ['Invalid date range', 'The source start date must be on or before its end date.'];
    const issues = [delivery < start || delivery > end ? 'source dates' : '', !master ? 'purchasing data' : '', !approved ? 'approval' : '', !terms ? 'commercial terms' : ''].filter(Boolean);
    return issues.length ? ['Review before conversion', 'Investigate ' + issues.join(', ') + '.'] : ['Ready for buyer review', 'Source dates, referenced data, approval and terms pass this checklist.'];
  }, 'Check the applicable system edition and local configuration. Record the PR item, rejected source, delivery date and owner. This is a standalone diagnostic, without SAP connectivity.'],
  disruption: ['Supply Disruption Triage Kit', '10', 'Prioritise affected orders by stock cover and revised arrival.', [
    ['Usable inventory (units)', 240], ['Daily demand (units)', 80], ['Days to revised arrival', 5], ['Critical to production', true]
  ], (stock, demand, arrival, critical) => {
    if (!demand) return ['Review required', 'Enter positive demand to estimate the shortage interval.'];
    const gap = Math.max(0, arrival - stock / demand);
    return [gap > 0 ? (critical ? 'Immediate escalation' : 'Prioritise recovery') : 'Monitor revised arrival', 'Uncovered interval: ' + fmt(gap) + ' days. Stock cover: ' + fmt(stock / demand) + ' days.'];
  }, 'Confirm revised arrival and usable stock first. Record the buyer’s deadline and the next step: expedite, reallocate, substitute or monitor.'],
  match: ['SAP Goods Receipt & Invoice Match Kit', '11', 'Reconcile quantities from the PO, receipt and invoice documents.', [
    ['PO quantity', 100], ['Posted receipt quantity', 65], ['Receipt reversal quantity', 5], ['Invoiced quantity (net)', 100], ['Delivery marked complete', false]
  ], (ordered, receipts, reversals, invoiced, completed) => {
    if (reversals > receipts) return ['Check receipt history', 'Reversals exceed the recorded receipts.'];
    const net = receipts - reversals;
    return [invoiced !== net ? 'Investigate quantity variance' : 'Quantity screen aligns', 'Net receipt: ' + fmt(net) + '. PO less net receipt: ' + fmt(ordered - net) + '. Invoice less net receipt: ' + fmt(invoiced - net) + '. ' + (completed ? 'Item is marked complete.' : 'Check delivery status and tolerance in SAP.')];
  }, 'Use consistent units and net postings. Review tolerance, price, currency, reversals and local system setup separately before any payment decision.'],
  packaging: ['Packaging Specification & Bid Scorecard', '14', 'Apply packaging evidence gates before ranking commercial bids.', [
    ['Material declaration accepted', true], ['Drop test accepted for quoted revision', false], ['Commercial score (%)', 92], ['Delivery score (%)', 84]
  ], (declaration, test, price, delivery) => [declaration && test ? 'Eligible for comparison' : 'Hold for mandatory evidence', 'Weighted bid score: ' + fmt(price * 0.6 + delivery * 0.4) + '% (60% commercial, 40% delivery).'], 'Define the exact design revision, test method and threshold in the RFQ. Check each supplier’s evidence before ranking its score.'],
  trace: ['Supply Chain Traceability Evidence Kit', '16', 'Check whether one shipment is traceable through each handoff.', [
    ['Supplier and manufacturing site recorded', true], ['Shipment and item recorded', true], ['Lot linked to shipment', false], ['Origin evidence reviewed', true]
  ], (...checks) => [checks.every(Boolean) ? 'Evidence chain complete for review' : 'Traceability gap open', (checks.length - checks.filter(Boolean).length) + ' link(s) still need evidence.'], 'Start with one shipment. Record the document proving each handoff and request a reconciled record wherever the chain breaks.'],
  makebuy: ['Make-or-Buy Cost & Capacity Model', '18', 'Compare annual “make” and “buy” costs under a capacity constraint.', [
    ['Annual volume (units)', 60000], ['Internal unit cost (€)', 5], ['External unit cost (€)', 8], ['Additional internal annual fixed cost (€)', 150000], ['Internal capacity (units per year)', 80000]
  ], (volume, make, buy, fixed, capacity) => {
    const internal = volume * make + fixed, external = volume * buy;
    const breakeven = buy > make ? fmt(fixed / (buy - make)) + ' units' : 'no volume-driven crossover';
    const result = volume > capacity ? 'Model a capacity remedy or buy option' : internal < external ? 'Make is lower cost in this scenario' : internal > external ? 'Buy is lower cost in this scenario' : 'Modeled costs are equal';
    return [result, 'Make: €' + fmt(internal) + '. Buy: €' + fmt(external) + '. Break-even: ' + breakeven + '.'];
  }, 'Align currency, volume, time horizon and cost scope. Review quality, capacity, service and time to qualify alongside costs.'],
  scorecard: ['Supplier Performance Scorecard', '20', 'Score delivery, quality and response while keeping evidence visible.', [
    ['On-time deliveries', 90], ['Total deliveries', 100], ['Defective units', 2], ['Units inspected', 100], ['Timely responses', 9], ['Total requests', 10], ['Mandatory evidence accepted', false]
  ], (onTime, deliveries, defects, inspected, timely, requests, verified) => {
    if (!deliveries || !inspected || !requests || onTime > deliveries || defects > inspected || timely > requests) return ['Check denominators', 'Each total must be positive and cover the corresponding count.'];
    const values = [onTime / deliveries, 1 - defects / inspected, timely / requests];
    return [verified ? 'Performance ready for review' : 'Mandatory evidence still open', 'Weighted score: ' + fmt(100 * (values[0] * 0.4 + values[1] * 0.4 + values[2] * 0.2)) + '%. Delivery / quality / responsiveness: ' + values.map(value => fmt(value * 100) + '%').join(' / ') + '.'];
  }, 'Use a consistent reporting window. Weight delivery and quality at 40% each and responsiveness at 20%. Assign an action to the weakest result.'],
  tier: ['Supplier Tier Mapping & Dependency Kit', '22', 'Identify common upstream sites across nominated suppliers.', [
    ['Tier 1 supplier A', 'A1'], ['A upstream site ID', 'Foundry X'], ['A site independently confirmed', true], ['Tier 1 supplier B', 'A2'], ['B upstream site ID', 'Foundry X'], ['B site independently confirmed', true]
  ], (supplierA, a, confirmedA, supplierB, b, confirmedB) => {
    if (!confirmedA || !confirmedB) return ['Confirm both routes', 'One or both upstream sites still lack independent evidence.'];
    if (supplierA.toLowerCase() === supplierB.toLowerCase()) return ['Verify supplier entries', 'Enter distinct nominated Tier 1 suppliers.'];
    return a.toLowerCase() === b.toLowerCase() ? ['Shared upstream site', 'Both suppliers depend on ' + a + '. Check tooling and qualification.'] : ['Two distinct confirmed sites', 'Check shared tooling, utilities and other dependencies before assuming independence.'];
  }, 'Use stable facility IDs rather than parent company names. Keep evidence and stock cover attached to the part under review.'],
  corrective: ['Supplier Corrective Action & Verification Kit', '24', 'Track containment, root cause, corrective action and effectiveness.', [
    ['Containment completed', true], ['Root cause verified', true], ['Corrective action implemented', true], ['Successful post-fix checks', 2], ['Successes required', 3], ['Closure independently reviewed', false]
  ], (contain, root, fixed, successes, required, review) => {
    if (required < 1) return ['Set success criteria', 'Enter a positive number of required checks.'];
    return [contain && root && fixed && successes >= required && review ? 'Ready to close' : 'Keep finding open', fmt(successes) + ' of ' + fmt(required) + ' effectiveness checks demonstrated.'];
  }, 'Record the problem, affected lots and immediate containment. Define the evidence and sample acceptance criteria for effectiveness before closure.'],
  capacity: ['Supplier Capacity Assurance & Ramp-Up Kit', '26', 'Estimate effective allocated capacity and compare it with weekly demand.', [
    ['Rated weekly capacity (units)', 1000], ['First-pass yield (%)', 90], ['Buyer allocation (%)', 50], ['Weekly demand (units)', 600], ['Line qualified for this item', true]
  ], (rated, yieldRate, allocation, demand, qualified) => {
    const output = rated * yieldRate / 100 * allocation / 100;
    const usable = qualified ? output : 0;
    return [!qualified ? 'Qualification pending' : usable < demand ? 'Capacity gap' : 'Modeled demand covered', 'Modeled allocated output: ' + fmt(output) + '. Qualified output: ' + fmt(usable) + '. Shortfall: ' + fmt(Math.max(0, demand - usable)) + ' units per week.'];
  }, 'Confirm the product family, line, period and buyer allocation in writing. Review yield and operating hours at each ramp-up gate.'],
  onboard: ['Supplier Onboarding & First-PO Readiness Kit', '28', 'Clear the supplier profile, required evidence and activation approval.', [
    ['Supplier profile verified', true], ['Policy acknowledgement received', true], ['Site audit required for this supplier', true], ['Required site audit accepted', false], ['Activation approved in local system', false]
  ], (profile, policy, auditRequired, audit, approved) => {
    const pending = [!profile ? 'supplier profile' : '', !policy ? 'policy acknowledgement' : '', auditRequired && !audit ? 'site audit' : '', !approved ? 'activation approval' : ''].filter(Boolean);
    return pending.length ? ['Hold first PO', 'Pending: ' + pending.join(', ') + '.'] : ['Ready for first-PO review', 'All selected onboarding conditions have passed.'];
  }, 'Apply the checks relevant to the supplier’s risk and scope. Verify sensitive supplier data only through your normal approved process.'],
  exceptions: ['Purchasing Exception Triage & GR/IR Kit', '29', 'Route sourcing, receiving and invoice exceptions to the correct team.', [
    ['Source assigned', true], ['Delivery independently confirmed', true], ['Net posted receipt quantity', 80], ['Net invoice quantity', 60]
  ], (source, delivered, received, invoiced) => {
    if (!source) return ['Purchasing', 'Verify the source and routing for the requisition or PO.'];
    if (delivered && !received) return ['Receiving', 'Confirm the delivery and check for a missing goods receipt.'];
    if (received > invoiced) return ['Accounts payable', 'Received quantity exceeds invoices by ' + fmt(received - invoiced) + '. Verify invoice status and reconcile the accounting value separately.'];
    if (invoiced > received) return ['Receiving and accounts payable', 'Invoice quantity exceeds receipts by ' + fmt(invoiced - received) + '. Check posting dates, reversals and actual delivery.'];
    return ['Review clear for this quantity screen', 'Record the supporting documents. Reconcile value, currency and period in the accounting system.'];
  }, 'Use a PO item as the unit of work. Record a named owner, supporting document references and a dated next action. This quantity screen does not determine the GR/IR ledger balance.']
};
export const fmt = number => new Intl.NumberFormat('en-GB', {maximumFractionDigits: 2}).format(number);

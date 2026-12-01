# SAP Goods Receipt & Invoice Match Kit

Reconcile quantities from the PO, receipt and invoice documents.

## Use the tool

Open index.html in your browser. Review the fictional example before replacing any input. The tool runs offline. No SAP or company systems are connected.

## Worked example

- PO quantity · 100

- Posted receipt quantity · 65

- Receipt reversal quantity · 5

- Invoiced quantity (net) · 100

- Delivery marked complete · No



**Investigate quantity variance**

Net receipt: 60. PO less net receipt: 40. Invoice less net receipt: 40. Check delivery status and tolerance in SAP.

## Review the decision

Use consistent units and net postings. Review tolerance, price, currency, reversals and local system setup separately before any payment decision.

## References

https://help.sap.com/docs/SAP_S4HANA_CLOUD/bb9f1469daf04bd894ab2167f8132a1a/225b8717e7094685b96e54a037df8083.html

https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/af9ef57f504840d2b81be8667206d485/7870b6531de6b64ce10000000a174cb4.html

MIT license. See the repository LICENSE.

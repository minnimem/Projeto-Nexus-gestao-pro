export function PointOfSaleQuoteFields({
  quoteConditions,
  quoteValidity,
  setQuoteConditions,
  setQuoteValidity,
}) {
  return (
    <>
      <label className="form-control">
        <span>Validade da proposta</span>
        <input type="date" value={quoteValidity} onChange={(event) => setQuoteValidity(event.target.value)} />
      </label>
      <label className="form-control client-picker-control">
        <span>Condicoes comerciais</span>
        <input value={quoteConditions} onChange={(event) => setQuoteConditions(event.target.value)} placeholder="Ex.: valores sujeitos a estoque e aprovação" />
      </label>
    </>
  );
}

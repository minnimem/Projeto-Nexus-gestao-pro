import { PointOfSaleCartList } from "./PointOfSaleCartList";
import { PointOfSaleCheckoutActions } from "./PointOfSaleCheckoutActions";
import { PointOfSaleCheckoutHeader } from "./PointOfSaleCheckoutHeader";
import { PointOfSaleDeliveryFields } from "./PointOfSaleDeliveryFields";
import { PointOfSalePaymentPanel } from "./PointOfSalePaymentPanel";
import { PointOfSaleReceiptStatus } from "./PointOfSaleReceiptStatus";
import { PointOfSaleTotalCard } from "./PointOfSaleTotalCard";

export function PointOfSaleCheckout({
  cart,
  cashMode,
  deliveryAddress,
  deliveryNote,
  deliveryType,
  cashReceiptDetail,
  cashReceiptReady,
  change,
  changeQuantity,
  descontoValor,
  handleExportProposalCsv,
  handlePrintProposal,
  handleSaveQuote,
  isMixedPayment,
  isPayOnDelivery,
  lastSale,
  message,
  mixedPaymentDifference,
  mixedPayments,
  mixedPaymentTotal,
  paymentInstallments,
  paymentMethod,
  paymentOptions,
  receivedAmount,
  receivedAmountRef,
  removeProduct,
  resetSaleDraft,
  saving,
  selectedCliente,
  selectedClienteId,
  session,
  setMixedPayments,
  setDeliveryAddress,
  setDeliveryNote,
  setDeliveryType,
  setPaymentInstallments,
  setPaymentMethod,
  setQuantity,
  setQuickReceivedAmount,
  setReceivedAmount,
  subtotal,
  total,
}) {
  return (
    <aside className="panel side-panel checkout-panel">
      <PointOfSaleCheckoutHeader
        cart={cart}
        resetSaleDraft={resetSaleDraft}
        selectedCliente={selectedCliente}
      />

      <PointOfSaleCartList
        cart={cart}
        changeQuantity={changeQuantity}
        removeProduct={removeProduct}
        setQuantity={setQuantity}
      />

      <section className="checkout-options" aria-label="Pagamento e entrega">
        {!cashMode && (
          <label className="form-control checkout-payment-choice">
            <span>Forma de pagamento</span>
            <select value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value)}>
              <option value="PIX">Pix</option>
              <option value="DINHEIRO">Dinheiro</option>
              <option value="CARTAO_CREDITO">Cartão de crédito</option>
              <option value="CARTAO_DEBITO">Cartão de débito</option>
              <option value="BOLETO">Boleto</option>
              <option value="MISTO">Misto</option>
            </select>
          </label>
        )}
        <PointOfSaleDeliveryFields
          deliveryAddress={deliveryAddress}
          deliveryNote={deliveryNote}
          deliveryType={deliveryType}
          setDeliveryAddress={setDeliveryAddress}
          setDeliveryNote={setDeliveryNote}
          setDeliveryType={setDeliveryType}
        />
      </section>

      <PointOfSaleTotalCard
        descontoValor={descontoValor}
        subtotal={subtotal}
        total={total}
      />

      {cashMode && (
        <PointOfSalePaymentPanel
          change={change}
          isMixedPayment={isMixedPayment}
          mixedPaymentDifference={mixedPaymentDifference}
          mixedPayments={mixedPayments}
          mixedPaymentTotal={mixedPaymentTotal}
          paymentInstallments={paymentInstallments}
          paymentMethod={paymentMethod}
          paymentOptions={paymentOptions}
          receivedAmount={receivedAmount}
          receivedAmountRef={receivedAmountRef}
          setMixedPayments={setMixedPayments}
          setPaymentInstallments={setPaymentInstallments}
          setPaymentMethod={setPaymentMethod}
          setQuickReceivedAmount={setQuickReceivedAmount}
          setReceivedAmount={setReceivedAmount}
          total={total}
        />
      )}

      {cashMode && (
        <PointOfSaleReceiptStatus
          cart={cart}
          cashReceiptDetail={cashReceiptDetail}
          cashReceiptReady={cashReceiptReady}
          paymentMethod={paymentMethod}
          selectedCliente={selectedCliente}
          total={total}
        />
      )}

      {message && <p className={`form-message ${message.type}`}>{message.text}</p>}
      <PointOfSaleCheckoutActions
        cart={cart}
        cashMode={cashMode}
        cashReceiptReady={cashReceiptReady}
        handleExportProposalCsv={handleExportProposalCsv}
        handlePrintProposal={handlePrintProposal}
        handleSaveQuote={handleSaveQuote}
        isPayOnDelivery={isPayOnDelivery}
        lastSale={lastSale}
        saving={saving}
        selectedClienteId={selectedClienteId}
        session={session}
      />
    </aside>
  );
}

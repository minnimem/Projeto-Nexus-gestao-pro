import { useEffect, useMemo, useRef, useState } from "react";
import { StatusBadge } from "../../../components/StatusBadge/StatusBadge";
import { asList, formatDate, formatNumber, parseDecimalInput } from "../../../utils/formatters";
import {
  canInstallmentPayment,
  cashPaymentOptions,
  createEmptyMixedPayments,
} from "../../../utils/payments";
import { CashOrderPicker } from "./CashOrderPicker";
import { CashPaymentColumn } from "./CashPaymentColumn";
import { CashProductDetails } from "./CashProductDetails";

const emptyPendingOrder = { id: "", itens: [], valor: 0 };

export function PendingPaymentsPanel({
  canOperate,
  caixa,
  charge,
  generatingCharge,
  filteredPendingOrders,
  onCopyCharge,
  onGenerateCharge,
  onReceiveOrder,
  onSearch,
  onSelectOrder,
  paymentForm,
  onPaymentFormChange,
  pendingSearch,
  receivingOrder,
  selectedPendingOrder,
}) {
  const pendingOrder = selectedPendingOrder || emptyPendingOrder;
  const [productDetailsPage, setProductDetailsPage] = useState(0);
  const pendingSearchRef = useRef(null);
  const pendingOrderListRef = useRef(null);
  const cashReceivedInputRef = useRef(null);
  const productItems = useMemo(() => asList(pendingOrder.itens), [pendingOrder.itens]);
  const productItemsPerPage = 10;
  const productPageCount = Math.max(1, Math.ceil(productItems.length / productItemsPerPage));
  const safeProductDetailsPage = Math.min(productDetailsPage, productPageCount - 1);
  const visibleProductItems = productItems.slice(
    safeProductDetailsPage * productItemsPerPage,
    safeProductDetailsPage * productItemsPerPage + productItemsPerPage,
  );
  const productItemsQuantityTotal = productItems.reduce((total, item) => total + Number(item.quantidade || 0), 0);
  const productItemsValueTotal = productItems.reduce((total, item) => {
    const quantidade = Number(item.quantidade || 0);
    const valorUnitario = Number(item.precoUnit || item.precoUnitario || item.preco || 0);
    return total + Number(item.subtotal || quantidade * valorUnitario || 0);
  }, 0);
  const productTotalDifference = Number((productItemsValueTotal - Number(pendingOrder.valor || 0)).toFixed(2));
  const cashReceivedValue = parseDecimalInput(paymentForm.valorRecebido);
  const cashOrderValue = Number(pendingOrder.valor || 0);
  const cashChangeValue = Number.isFinite(cashReceivedValue) ? cashReceivedValue - cashOrderValue : null;
  const cashReceiveBlocked =
    paymentForm.metodoPagamento === "DINHEIRO" &&
    (cashChangeValue === null || cashChangeValue < 0);
  const chargeRequired = ["PIX", "BOLETO"].includes(paymentForm.metodoPagamento);
  const chargeGeneratedForOrder = charge && String(charge.pedidoId || "") === String(pendingOrder.id);
  const chargeReceiveBlocked = chargeRequired && !chargeGeneratedForOrder;
  const paymentReceiveBlocked = cashReceiveBlocked || chargeReceiveBlocked;

  useEffect(() => {
    setProductDetailsPage(0);
  }, [pendingOrder.id]);

  useEffect(() => {
    if (productDetailsPage > productPageCount - 1) {
      setProductDetailsPage(productPageCount - 1);
    }
  }, [productDetailsPage, productPageCount]);

  useEffect(() => {
    if (!pendingOrder.id) return;
    pendingOrderListRef.current
      .querySelector(`[data-order-id="${CSS.escape(String(pendingOrder.id))}"]`)
      .scrollIntoView({ block: "nearest" });
  }, [pendingOrder.id]);

  useEffect(() => {
    if (paymentForm.metodoPagamento === "DINHEIRO") {
      cashReceivedInputRef.current.focus();
      cashReceivedInputRef.current.select();
    }
  }, [paymentForm.metodoPagamento]);

  useEffect(() => {
    function handlePendingPaymentShortcut(event) {
      if (event.altKey || event.ctrlKey || event.metaKey || receivingOrder) return;

      if (event.key === "F2") {
        event.preventDefault();
        pendingSearchRef.current.focus();
        pendingSearchRef.current.select();
      }

      if (["ArrowDown", "ArrowUp"].includes(event.key) && filteredPendingOrders.length > 0) {
        event.preventDefault();
        const currentIndex = Math.max(0, filteredPendingOrders.findIndex((pedido) => String(pedido.id) === String(pendingOrder.id)));
        const direction = event.key === "ArrowDown" ? 1 : -1;
        const nextIndex = (currentIndex + direction + filteredPendingOrders.length) % filteredPendingOrders.length;
        onSelectOrder(filteredPendingOrders[nextIndex].id);
      }

      const shortcutPaymentOption = cashPaymentOptions.find((option) => option.shortcut === event.key);
      if (shortcutPaymentOption && pendingOrder.id) {
        event.preventDefault();
        onPaymentFormChange((prev) => ({
          metodoPagamento: shortcutPaymentOption.value,
          parcelas: canInstallmentPayment(shortcutPaymentOption.value) ? prev.parcelas : 1,
          pagamentos: prev.pagamentos || createEmptyMixedPayments(),
          valorRecebido: prev.valorRecebido || "",
        }));
      }

      if (event.key === "F10" && pendingOrder.id && ["PIX", "BOLETO"].includes(paymentForm.metodoPagamento)) {
        event.preventDefault();
        onGenerateCharge(pendingOrder.id);
      }

      if (event.key === "F8" && pendingOrder.id && !paymentReceiveBlocked) {
        event.preventDefault();
        onReceiveOrder(pendingOrder.id);
      }
    }

    window.addEventListener("keydown", handlePendingPaymentShortcut);
    return () => window.removeEventListener("keydown", handlePendingPaymentShortcut);
  }, [filteredPendingOrders, onGenerateCharge, onPaymentFormChange, onReceiveOrder, onSelectOrder, paymentForm.metodoPagamento, paymentReceiveBlocked, pendingOrder, receivingOrder]);

  return (
    <section className="panel orders-panel cash-simple-panel">
      <div className="cash-receive-grid">
        <aside className="cash-queue-column">
          <div className="cash-queue-heading">
            <h3>Fila de vendas</h3>
            <strong>{formatNumber(filteredPendingOrders.length)}</strong>
          </div>
          <CashOrderPicker
            filteredPendingOrders={filteredPendingOrders}
            onSearch={onSearch}
            onSelectOrder={onSelectOrder}
            pendingOrderListRef={pendingOrderListRef}
            pendingSearch={pendingSearch}
            pendingSearchRef={pendingSearchRef}
            selectedPendingOrder={pendingOrder}
          />
        </aside>
        <aside className={`sale-summary ${selectedPendingOrder ? "" : "cash-empty-summary"}`}>
          <div className="cash-order-column">
            {selectedPendingOrder ? (
              <>
                <div className="cash-pos-column-label order">
                  <span>Pedido</span>
                  <strong>Itens, cliente e observação</strong>
                </div>
                <div className="sale-summary-head">
                  <div>
                    <span>Valor enviado ao caixa</span>
                    <strong>{pendingOrder.cliente || "Cliente não informado"}</strong>
                  </div>
                  <StatusBadge status="PENDENTE" />
                </div>

                <div className="sale-summary-meta cash-simple-meta">
                  <div>
                    <span>Número</span>
                    <strong>{pendingOrder.numero || pendingOrder.id}</strong>
                  </div>
                  <div>
                    <span>Vendedor</span>
                    <strong>{pendingOrder.usuario || pendingOrder.vendedor || "-"}</strong>
                  </div>
                  <div>
                    <span>Pagamento</span>
                    <strong>{pendingOrder.metodoPagamentoDescricao || pendingOrder.metodoPagamento || "-"}</strong>
                  </div>
                  <div>
                    <span>Filial</span>
                    <strong>{pendingOrder.filial || "Empresa"}</strong>
                  </div>
                  <div>
                    <span>Data</span>
                    <strong>{formatDate(pendingOrder.data)}</strong>
                  </div>
                </div>

                {pendingOrder.observacaoEntrega && (
                  <div className="sale-summary-note">
                    <span>Observação</span>
                    <strong>{pendingOrder.observacaoEntrega}</strong>
                  </div>
                )}

                <CashProductDetails
                  productItems={productItems}
                  productItemsPerPage={productItemsPerPage}
                  productItemsQuantityTotal={productItemsQuantityTotal}
                  productItemsValueTotal={productItemsValueTotal}
                  productPageCount={productPageCount}
                  productTotalDifference={productTotalDifference}
                  safeProductDetailsPage={safeProductDetailsPage}
                  setProductDetailsPage={setProductDetailsPage}
                  visibleProductItems={visibleProductItems}
                />
              </>
            ) : (
              <div className="cash-empty-cart-state" role="status">
                <strong>Nenhum pedido selecionado</strong>
                <p>Selecione uma venda na fila para conferir os itens e receber o pagamento.</p>
              </div>
            )}
          </div>
          <CashPaymentColumn
            caixa={caixa}
            canOperate={canOperate}
            cashChangeValue={cashChangeValue}
            cashReceiveBlocked={cashReceiveBlocked}
            cashReceivedInputRef={cashReceivedInputRef}
            charge={charge}
            chargeGeneratedForOrder={chargeGeneratedForOrder}
            chargeReceiveBlocked={chargeReceiveBlocked}
            generatingCharge={generatingCharge}
            onCopyCharge={onCopyCharge}
            onGenerateCharge={onGenerateCharge}
            onPaymentFormChange={onPaymentFormChange}
            onReceiveOrder={onReceiveOrder}
            paymentForm={paymentForm}
            paymentReceiveBlocked={paymentReceiveBlocked}
            receivingOrder={receivingOrder}
            selectedPendingOrder={pendingOrder}
          />
        </aside>
      </div>

    </section>
  );
}

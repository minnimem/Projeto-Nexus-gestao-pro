import { formatNumber } from "../../../utils/formatters";
import { PointOfSaleClientPicker } from "./PointOfSaleClientPicker";
import { PointOfSaleDiscountControl } from "./PointOfSaleDiscountControl";
import { PointOfSaleProductPicker } from "./PointOfSaleProductPicker";
import { PointOfSalePrioritySelect } from "./PointOfSalePrioritySelect";
import { PointOfSaleQuoteFields } from "./PointOfSaleQuoteFields";

export function PointOfSaleCatalog({
  activeProducts,
  addProduct,
  addProductFromSearch,
  caixa,
  cashMode,
  clientSearch,
  clientSearchRef,
  discount,
  discountAmount,
  discountMode,
  filteredClientes,
  filteredProducts,
  priority,
  productSearch,
  productSearchRef,
  quoteConditions,
  quoteValidity,
  selectedClienteId,
  setClientSearch,
  setDiscount,
  setDiscountAmount,
  setDiscountMode,
  setPriority,
  setProductSearch,
  setQuoteConditions,
  setQuoteValidity,
  setSelectedClienteId,
}) {
  return (
    <article className="panel pos-panel">
      <div className="panel-title">
        <div>
          <h2>{cashMode ? "PDV do caixa" : "Nova venda"}</h2>
          <p>
            {cashMode
              ?
              "Venda direta no caixa. Para receber venda do vendedor, use a lista de pagamentos acima."
              : "Escolha o cliente e os produtos; confira pagamento, entrega e total no carrinho."}
          </p>
        </div>
        <span>{cashMode && caixa ? `Caixa ${caixa.status}` : `${formatNumber(activeProducts.length)} produtos`}</span>
      </div>

      <div className="pos-form-grid">
        <PointOfSaleClientPicker
          cashMode={cashMode}
          clientSearch={clientSearch}
          clientSearchRef={clientSearchRef}
          filteredClientes={filteredClientes}
          selectedClienteId={selectedClienteId}
          setClientSearch={setClientSearch}
          setSelectedClienteId={setSelectedClienteId}
        />

        {!cashMode && (
          <PointOfSalePrioritySelect
            priority={priority}
            setPriority={setPriority}
          />
        )}

        <PointOfSaleDiscountControl
          discount={discount}
          discountAmount={discountAmount}
          discountMode={discountMode}
          setDiscount={setDiscount}
          setDiscountAmount={setDiscountAmount}
          setDiscountMode={setDiscountMode}
        />

        {!cashMode && (
          <PointOfSaleQuoteFields
            quoteConditions={quoteConditions}
            quoteValidity={quoteValidity}
            setQuoteConditions={setQuoteConditions}
            setQuoteValidity={setQuoteValidity}
          />
        )}
      </div>

      <PointOfSaleProductPicker
        addProduct={addProduct}
        addProductFromSearch={addProductFromSearch}
        cashMode={cashMode}
        filteredProducts={filteredProducts}
        productSearch={productSearch}
        productSearchRef={productSearchRef}
        setProductSearch={setProductSearch}
      />
    </article>
  );
}

import { X } from "lucide-react";
import { getClientName } from "../../../utils/customers";
import { formatNumber } from "../../../utils/formatters";

export function PointOfSaleCheckoutHeader({
  cart,
  resetSaleDraft,
  selectedCliente,
}) {
  return (
    <div className="panel-title compact">
      <div>
        <h2>Carrinho</h2>
        <p>{selectedCliente ? getClientName(selectedCliente) : "Aguardando cliente"}</p>
      </div>
      <div className="cart-header-actions">
        <span className="cart-count-badge">
          {formatNumber(cart.reduce((total, item) => total + Number(item.quantidade || 0), 0))} un.
        </span>
        {cart.length > 0 && (
          <button className="cart-clear-button" onClick={resetSaleDraft} type="button">
            <X size={15} />
            Limpar
          </button>
        )}
      </div>
    </div>
  );
}

import { SALES_VIEWS } from "../constants/salesNavigation";
import { canAccessModule } from "../../../utils/permissions";

export function SalesViewTabs({ onChange, session, view }) {
  const visibleViews = SALES_VIEWS.filter((item) => item.value !== "fiscal" || canAccessModule(session, "fiscal"));
  return (
    <div className="view-switch sales-module-switch" role="tablist" aria-label="Vendas">
      {visibleViews.map((item) => {
        const Icon = item.icon;
        return (
          <button
            className={view === item.value ? "active" : ""}
            key={item.value}
            onClick={() => onChange(item.value)}
            type="button"
          >
            <Icon size={17} />
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

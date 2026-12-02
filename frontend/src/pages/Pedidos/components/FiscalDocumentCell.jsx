import { StatusBadge } from "../../../components/StatusBadge/StatusBadge";
import { formatNumber } from "../../../utils/formatters";

export function FiscalDocumentCell({ documento, realConclusion }) {
  const fiscalDocument = documento || {};
  return (
    <>
      <strong>
        {fiscalDocument.id
          ? `${fiscalDocument.modelo || "-"} ${fiscalDocument.serie || "-"}-${fiscalDocument.numero || "-"}`
          : "Não preparado"}
      </strong>
      <small>{fiscalDocument.chaveAcesso || fiscalDocument.protocolo || "Aguardando homologação"}</small>
      {fiscalDocument.possuiPendenciasFiscais && (
        <StatusBadge
          label={`Cadastro fiscal pendente${Number(fiscalDocument.totalPendenciasFiscais) > 0 ? ` (${formatNumber(fiscalDocument.totalPendenciasFiscais)})` : ""}`}
          status="PENDENTE"
        />
      )}
      {fiscalDocument.id && (
        <StatusBadge
          label={realConclusion.label}
          status={realConclusion.tone === "aprovado" ? "CONCLUIDO" : "PENDENTE"}
        />
      )}
    </>
  );
}

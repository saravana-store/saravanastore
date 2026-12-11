import "./OfferStatusBadge.css";

interface OfferStatusBadgeProps {
  /** true = Valid, false = Expired */
  valid: boolean;
  className?: string;
}

/**
 * Displays a visual status pill ("Valid" or "Expired") for an offer card.
 */
function OfferStatusBadge({ valid, className = "" }: OfferStatusBadgeProps) {
  const statusClass = valid
    ? "offer-status-badge--valid"
    : "offer-status-badge--expired";

  return (
    <span
      className={`offer-status-badge ${statusClass} ${className}`.trim()}
      aria-label={valid ? "Offer status: Valid" : "Offer status: Expired"}
    >
      <i
        className={`bi ${valid ? "bi-check-circle-fill" : "bi-x-circle-fill"}`}
        aria-hidden="true"
      />
      <span>{valid ? "Valid" : "Expired"}</span>
    </span>
  );
}

export default OfferStatusBadge;

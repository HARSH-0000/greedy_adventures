import Image from "next/image";
import type { AdventurePackage } from "@/lib/adventure-data";

type PackageCardProps = {
  item: AdventurePackage;
  onBook: (item: AdventurePackage) => void;
};

export function PackageCard({ item, onBook }: PackageCardProps) {
  return (
    <article className="chat-package-card">
      <div className="chat-package-image">
        <Image alt={item.imageAlt} fill sizes="260px" src={item.image} unoptimized />
        {item.badge ? <span className="package-badge">{item.badge}</span> : null}
      </div>
      <div className="chat-package-body">
        <div className="package-location">{item.location}</div>
        <h4>{item.name}</h4>
        <p>{item.shortDescription}</p>
        <ul>
          {item.includes.slice(0, 3).map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        <div className="package-card-bottom">
          <div><small>Per person</small><strong>{item.displayPrice}</strong></div>
          <button type="button" onClick={() => onBook(item)}>
            Choose <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </article>
  );
}

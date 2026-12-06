import Image from "next/image";

const media = [
  {
    title: "The exit",
    label: "Pattaya · Tandem jump",
    image: "https://v2studio.greedyadventures.com/api/public/media/28e0ebaa-f816-4ee7-90bf-96f3498dd94e",
    alt: "Tandem skydivers in freefall beside the aircraft",
    href: "https://greedyadventures.com/destinations/pattaya/sea-view-tandem-skydive-pattaya"
  },
  {
    title: "Under canopy",
    label: "Mount Abu · Tandem jump",
    image: "https://v2studio.greedyadventures.com/api/public/media/59f566c2-41a5-4a4d-83d7-a762b432d803",
    alt: "Tandem skydivers descending under a parachute",
    href: "https://greedyadventures.com/destinations/mount-abu/mount-abu-tandem-skydiving"
  }
];

export function MediaGallery() {
  return (
    <section className="chat-media-section" aria-label="Skydiving photos and video">
      <div className="chat-section-label">
        <span>FROM THE PLANE DOOR</span><span>PHOTOS & VIDEO</span>
      </div>
      <div className="chat-media-grid">
        {media.map((item) => (
          <a className="chat-media-photo" href={item.href} key={item.title} rel="noreferrer" target="_blank">
            <Image alt={item.alt} fill sizes="130px" src={item.image} unoptimized />
            <span className="media-caption"><strong>{item.title}</strong><small>{item.label}</small></span>
          </a>
        ))}
        <a
          className="chat-video-card"
          href="https://greedyadventures.com/destinations/pattaya/sea-view-tandem-skydive-pattaya"
          rel="noreferrer"
          target="_blank"
        >
          <span className="play-mark" aria-hidden="true">▶</span>
          <span className="video-card-copy">
            <small>OFFICIAL EXPERIENCE</small>
            <strong>Watch the jump</strong>
            <span>Open the full photo & video gallery ↗</span>
          </span>
        </a>
      </div>
    </section>
  );
}

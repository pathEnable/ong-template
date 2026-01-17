import Image from "next/image";

const galleryImages = [
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2604&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=2670&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2670&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2670&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=2674&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2670&auto=format&fit=crop",
];

export default function GaleriePage() {
  return (
    <div className="container py-12 md:py-24 px-4 md:px-6">
      <div className="text-center mb-12 md:mb-16">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">Galerie</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Quelques images illustrant nos actions sur le terrain, les communautés accompagnées et l&apos;engagement de
          nos équipes.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {galleryImages.map((src) => (
          <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-xl border bg-muted">
            <Image src={src} alt="Projet de l&apos;ONG" fill className="object-cover hover:scale-105 transition-transform duration-500" />
          </div>
        ))}
      </div>
    </div>
  );
}

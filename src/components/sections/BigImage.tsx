import { FadeIn } from "../ui/FadeIn";

export function BigImage() {
  return (
    <section className="py-12 px-6 md:px-12">
      <FadeIn>
        <div className="w-full aspect-[16/8] overflow-hidden bg-gray-100">
          <img
            src="https://69sfgmk1pv2omedb.public.blob.vercel-storage.com/new-templates/furniture/w0P9uWcaKhwj6iXHy2C3UEa2bkw.avif"
            alt="Serene Bedroom"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex justify-between mt-4 text-[10px] uppercase tracking-widest text-nordic-muted">
          <span>Organic Beds Collection</span>
          <span>{new Date().getFullYear()}</span>
        </div>
      </FadeIn>
    </section>
  );
}


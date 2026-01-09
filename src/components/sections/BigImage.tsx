import { FadeIn } from "../ui/FadeIn";

export function BigImage() {
  return (
    <section className="py-12 px-6 md:px-12">
      <FadeIn>
        <div className="w-full aspect-[16/8] overflow-hidden bg-gray-100">
          <img 
            src="https://www.dropbox.com/scl/fi/ft1v52cgh30b9pvul98z0/w0P9uWcaKhwj6iXHy2C3UEa2bkw.avif?rlkey=k4u8sguylxp4o82ug31ch9dsw&st=nthwo3t2&raw=1" 
            alt="Serene Bedroom"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex justify-between mt-4 text-[10px] uppercase tracking-widest text-nordic-muted">
          <span>Organic Beds Collection</span>
          <span>2025</span>
        </div>
      </FadeIn>
    </section>
  );
}

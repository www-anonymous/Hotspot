export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="border-b border-[#dde5df] bg-[#eef1e9]">
      <div className="container-shell py-16 sm:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-[800px] text-[46px] leading-[1] font-black tracking-[-0.052em] sm:text-[64px]">
          {title}
        </h1>
        <p className="mt-6 max-w-[690px] text-[17px] leading-7 text-[#607068] sm:text-[19px]">
          {description}
        </p>
      </div>
    </section>
  );
}

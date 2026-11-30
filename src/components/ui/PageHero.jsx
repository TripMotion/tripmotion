export default function PageHero({ title, text, image }) {
  return (
    <section className="relative flex min-h-[40vh] items-end bg-ink pt-24 text-white">
      {image && <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-12">
        <h1 className="text-4xl font-extrabold text-white md:text-5xl">{title}</h1>
        {text && <p className="mt-3 max-w-2xl text-white/85">{text}</p>}
      </div>
    </section>
  )
}

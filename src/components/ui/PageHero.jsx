export default function PageHero({ title, text, image }) {
  return (
    <section className="relative flex min-h-[44vh] items-end bg-ink pt-24 text-white">
      {image && <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />}
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-transparent" />
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-14">
        <h1 className="max-w-3xl text-white">{title}</h1>
        {text && <p className="mt-4 max-w-xl text-lg text-white/85">{text}</p>}
      </div>
    </section>
  )
}

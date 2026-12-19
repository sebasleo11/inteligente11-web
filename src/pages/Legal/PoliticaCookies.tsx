export default function PoliticaCookies() {
  return (
    <section className="bg-[#05060a] py-16 px-4 sm:px-6 lg:px-8 text-white animate-[fadeInUp_0.9s_ease-out_0.08s_both]">
      <div className="mx-auto max-w-[900px]">
        <header className="mb-8 text-center">
          <p className="text-sm uppercase tracking-widest text-cyan-300/80">Política de Cookies</p>
          <h1 className="mt-3 text-2xl font-semibold">Política de Cookies</h1>
          <p className="mt-2 text-sm text-slate-400">Cómo y por qué usamos cookies en este sitio.</p>
        </header>

        <div className="prose prose-invert max-w-none text-slate-300 leading-7">
          <p>
            Este sitio utiliza cookies y tecnologías similares para mejorar la experiencia del usuario. Las cookies son pequeños
            archivos que se almacenan en el dispositivo del visitante y permiten recordar preferencias, optimizar la navegación
            y obtener estadísticas anónimas sobre el uso del sitio.
          </p>

          <p>
            Si aceptás la medición publicitaria, utilizamos el píxel de OpenAI para conocer visitas y clics en enlaces de contacto
            y medir el rendimiento de los anuncios de ChatGPT. El píxel puede usar cookies propias de atribución y reconocimiento
            del navegador; también puede detectar y cifrar mediante hash datos de contacto compatibles para mejorar la medición.
            La información se comunica a OpenAI con fines de medición.
          </p>

          <p>
            El usuario puede configurar su navegador para bloquear o eliminar cookies en cualquier momento. No obstante, algunas
            funcionalidades del sitio podrían verse afectadas si se deshabilitan por completo las cookies.
          </p>

          <p>
            La medición publicitaria es opcional y permanece desactivada hasta que la autorices. Podés aceptar, rechazar o cambiar
            tu elección en cualquier momento desde «Preferencias de privacidad», en el pie del sitio. Rechazar la medición no limita
            el acceso a nuestros servicios.
          </p>

          <div className="mt-6 text-center">
            <a href="/" className="inline-flex rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 px-6 py-3 text-sm font-semibold text-black">
              Volver al Inicio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

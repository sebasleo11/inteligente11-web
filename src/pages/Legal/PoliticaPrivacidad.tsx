export default function PoliticaPrivacidad() {
  return (
    <section className="bg-[#05060a] py-16 px-4 sm:px-6 lg:px-8 text-white animate-[fadeInUp_0.9s_ease-out_0.08s_both]">
      <div className="mx-auto max-w-[900px]">
        <header className="mb-8 text-center">
          <p className="text-sm uppercase tracking-widest text-cyan-300/80">Política de Privacidad</p>
          <h1 className="mt-3 text-2xl font-semibold">Política de Privacidad</h1>
          <p className="mt-2 text-sm text-slate-400">Cómo recogemos, usamos y protegemos los datos personales.</p>
        </header>

        <div className="prose prose-invert max-w-none text-slate-300 leading-7">
          <p>
            En InteliGENTE11 respetamos la privacidad de nuestros visitantes y tratamos los datos personales con responsabilidad.
            Los datos que el usuario facilite mediante formularios de contacto, suscripciones o solicitudes serán utilizados
            exclusivamente para responder consultas, prestar los servicios solicitados y enviar novedades cuando el usuario
            lo haya autorizado.
          </p>

          <p>
            InteliGENTE11 no vende ni alquila datos personales a terceros. Los datos únicamente se comparten cuando existe una
            obligación legal, resulte necesario para prestar un servicio solicitado o el usuario autorice expresamente una finalidad
            opcional, como la medición publicitaria descrita a continuación.
          </p>

          <p>
            Con tu autorización, el píxel de OpenAI permite medir visitas y clics de contacto y atribuirlos a anuncios de ChatGPT.
            OpenAI puede recibir identificadores de atribución, datos técnicos de navegación y datos de contacto compatibles
            transformados mediante hash por el píxel. No enviamos el contenido de tus mensajes de WhatsApp. Esta medición es
            opcional: podés modificar tu consentimiento desde «Preferencias de privacidad» en el pie del sitio. Consultá la
            <a href="/cookies" className="text-cyan-300 underline"> política de cookies</a> para más información.
          </p>

          <p>
            El usuario tiene derecho a solicitar en cualquier momento la rectificación, limitación, portabilidad o supresión de
            sus datos. Para ejercer estos derechos puede utilizar los canales de contacto disponibles en el sitio. Cuando se
            reciban solicitudes de eliminación, se evaluarán las obligaciones legales que puedan impedir la supresión inmediata.
          </p>

          <p>
            La navegación no implica que aceptes la medición publicitaria opcional. Para consultas específicas sobre tratamiento
            de datos o para solicitar copias o modificaciones, contactanos a través de los canales de contacto del sitio.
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

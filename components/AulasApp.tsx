'use client'

import { useEffect, useRef, useState } from 'react'
import { AULAS, type Aula } from '@/lib/aulas'

const capa = (aula: Aula) => `/app/aulas/aula-${aula.id.replace('.', '-')}.jpg`

/** Aulas do app. O vídeo abre por cima da página e o player do YouTube só carrega depois do toque. */
export function AulasApp() {
  const [aula, setAula] = useState<Aula | null>(null)
  const janela = useRef<HTMLDialogElement>(null)
  const [primeira, ...outras] = AULAS

  useEffect(() => {
    if (aula) janela.current?.showModal()
  }, [aula])

  return (
    <section className="secao" aria-labelledby="titulo-aulas">
      <button type="button" className="aula-primeira" onClick={() => setAula(primeira)}>
        <img src={capa(primeira)} alt="" width={960} height={540} />
        <span>
          <strong>Já assinou e vai entrar pela primeira vez?</strong>
          <span>
            Assista à aula {primeira.id} · {primeira.duracao}
          </span>
        </span>
      </button>

      <h2 id="titulo-aulas" className="secao-titulo">
        Veja como o app funciona
      </h2>
      <div className="app-telas">
        {outras.map((a) => (
          <button type="button" key={a.id} className="app-tela aula-cartao" onClick={() => setAula(a)}>
            <img src={capa(a)} alt="" width={960} height={540} loading="lazy" />
            <strong>
              {a.id} {a.titulo}
            </strong>
            <span>{a.duracao}</span>
          </button>
        ))}
      </div>

      {aula && (
        <dialog
          ref={janela}
          className="aula-janela"
          aria-labelledby="titulo-aula-aberta"
          // Fecha tirando a janela da tela: o aviso "close" do navegador atrasa e fecharia a aula aberta em seguida
          onCancel={(e) => {
            e.preventDefault()
            setAula(null)
          }}
          onClose={() => setAula(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) setAula(null)
          }}
        >
          <div className="aula-janela-corpo">
            <div className="aula-janela-topo">
              <h3 id="titulo-aula-aberta">
                {aula.id} {aula.titulo}
              </h3>
              <button type="button" className="btn btn-ghost" onClick={() => setAula(null)}>
                Fechar
              </button>
            </div>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${aula.yt}?autoplay=1&rel=0&playsinline=1`}
              title={`Aula ${aula.id}: ${aula.titulo}`}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </dialog>
      )}
    </section>
  )
}

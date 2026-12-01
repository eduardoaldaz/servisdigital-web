import type { Metadata } from 'next';
import { Download } from 'lucide-react';
import { CtaBand } from '@/components/bloques';
import { PageHero } from '@/components/page-hero';
import { Container, Section } from '@/components/ui';

const titulo = 'Guía gratuita: agentes de IA en tu empresa';
const descripcion =
  'Qué es un agente de IA, 6 tareas que ya puedes delegarle, cómo elegir el primer proceso y un plan de 30 días para empezar sin riesgos. PDF gratuito de 14 páginas.';
const PDF = '/guias/agentes-ia-servis-digital.pdf';

export const metadata: Metadata = {
  title: titulo,
  description: descripcion,
  alternates: { canonical: '/guias/agentes-ia' },
  openGraph: { title: titulo, description: descripcion, url: '/guias/agentes-ia', type: 'website', images: ['/guias/agentes-ia-portada.jpg'] },
};

const CONTENIDO = [
  'Qué diferencia a un agente de un chatbot',
  '6 tareas que un agente ya puede hacer: facturas, consultas, pedidos, informes, documentos y cobros',
  'Para cada una: cómo se hace hoy, qué hace el agente, qué necesita y qué revisa una persona',
  'Cinco preguntas para elegir el primer proceso',
  'Un plan realista de 30 días, del proceso manual al piloto',
  'Tres riesgos y cómo evitarlos, y qué preguntar a cualquier proveedor',
];

export default function GuiaAgentesPage() {
  return (
    <>
      <PageHero
        migas={[{ href: '/guias/agentes-ia', label: 'Guía: agentes de IA' }]}
        titulo="Agentes de IA en tu empresa."
        texto="Una guía práctica y gratuita para entender qué tareas puedes delegarle hoy a la IA y cómo empezar sin poner en riesgo tu operación. Sin tecnicismos."
      >
        <a
          href={PDF}
          download
          className="mt-9 inline-flex h-13 items-center gap-2 rounded-full bg-[var(--boton)] px-7 text-[16px] font-semibold text-[var(--boton-texto)] hover:bg-[var(--boton-hover)]"
        >
          <Download className="size-4" aria-hidden /> Descargar la guía (PDF, 14 páginas)
        </a>
      </PageHero>
      <Section>
        <Container className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <h2 className="font-display text-[28px] font-extrabold tracking-[-0.03em] text-primer">Qué vas a encontrar</h2>
            <ul className="mt-6 flex flex-col gap-4">
              {CONTENIDO.map((c) => (
                <li key={c} className="flex gap-3 text-[17px] leading-relaxed text-secundario">
                  <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-plano" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <a href={PDF} download className="block overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/guias/agentes-ia-portada.jpg" alt="Portada de la guía Agentes de IA en tu empresa" width={540} height={675} className="h-auto w-full" />
          </a>
        </Container>
      </Section>
      <CtaBand titulo="¿Qué proceso le darías a un agente?" texto="En 30 minutos lo revisamos contigo y te decimos con franqueza si la IA ayuda ahí y por dónde empezar." />
    </>
  );
}

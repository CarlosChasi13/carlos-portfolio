import Link from "next/link"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ProjectCard } from "@/components/project-card"
import { SkillBadge } from "@/components/skill-badge"
import { Timeline } from "@/components/timeline"
import { ContactForm } from "@/components/contact-form"
import { CreativeHero } from "@/components/creative-hero"
import { FloatingNav } from "@/components/floating-nav"
import { MouseFollower } from "@/components/mouse-follower"
import { ScrollProgress } from "@/components/scroll-progress"
import { SectionHeading } from "@/components/section-heading"
import { GlassmorphicCard } from "@/components/glassmorphic-card"
import { CertificateCard } from "@/components/certificate-card"
import DownloadCvButton from "@/components/cv_download"

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 via-zinc-900 to-black text-white overflow-hidden">
      <MouseFollower />
      <ScrollProgress />
      <FloatingNav />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-sky-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block">
              <div className="relative px-3 py-1 text-sm font-medium rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-4 mt-4">
                <span className="relative z-10">Software Engineer</span>
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 animate-pulse"></span>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="block">Hola, soy</span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-500">
                Carlos Chasi
              </span>
            </h1>
            <p className="text-xl text-zinc-400 max-w-[600px]">
              Creo soluciones informáticas para problemas de la vida diaria.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button className="relative overflow-hidden group bg-gradient-to-r from-blue-500 to-cyan-500 border-0">
                <span className="relative z-10 flex items-center">
                  Ver Proyectos <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
              </Button>
              <Button
                variant="outline"
                className="border-zinc-700 text-cyan-400 hover:text-cyan-300 hover:border-zinc-500"
              >
                Contáctame
              </Button>
            </div>
            <div className="flex gap-4 pt-4">
              <Link href="https://github.com/CarlosChasi13" target="_blank" rel="noopener noreferrer">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                >
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </Button>
              </Link>
              <Link href="https://www.linkedin.com/in/carlos-chasi-8246993b1/" target="_blank" rel="noopener noreferrer">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                >
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </Button>
              </Link>
              <Link href="mailto:chasicarlos1a@gmail.com">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                >
                  <Mail className="h-5 w-5" />
                  <span className="sr-only">Email</span>
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <CreativeHero />
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center items-start p-1">
            <div className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/*Acerca de */}
      <section id="about" className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/3 left-1/3 w-64 h-64 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading title="Sobre mí" subtitle="Mi trayectoria" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-16">
            <div className="relative">
              <div className="absolute -inset-4 rounded-xl bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-xl opacity-70"></div>
              <div className="relative aspect-square rounded-xl overflow-hidden border border-zinc-800">
                <img
                  src="/Carlos.jpg?height=600&width=600"
                  alt="Carlos Chasi"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full p-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-sm font-medium">Disponible para trabajo</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <GlassmorphicCard>
                <p className="text-lg text-zinc-300">
                  Ingeniero de Software graduado de la Universidad de las Fuerzas Ar
                  madas ESPE. Profesional proactivo con experiencia en el desarrollo y
                  mantenimiento de sistemas informáticos y soluciones digitales automa-
                  tizadas.
                </p>
                <p className="text-lg text-zinc-300 mt-4">
                  Cuento con habilidades sólidas en gestión de bases de datos,
                  desarrollo frontend y backend, análisis de requerimientos técnicos y op
                  timización de procesos administrativos para mejorar la eficiencia orga
                  nizacional. Poseo experiencia en proyectos de gestión empresarial y aca
                  démica con soluciones web y aplicaciones móviles.
                  He participado en proyectos de gestión empresarial y académica con soluciones web
                  y aplicaciones móviles.
                </p>
                <p className="text-lg text-zinc-300 mt-4">
                  Me destaco por mi
                  capacidad de aprendizaje continuo, adaptabilidad a diferentes entornos
                  tecnológicos, entrega de productos de alta calidad y facilidad para el tra
                  bajo en equipo. Busco una oportunidad que me permita seguir creciendo
                  profesionalmente y aportar valor mediante soluciones tecnológicas.
                </p>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="space-y-1">
                    <div className="text-sm text-zinc-500">Nombre</div>
                    <div className="font-medium">Carlos Chasi</div>
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div className="text-sm text-zinc-500">Email</div>
                    <div className="font-medium break-all">
                      chasicarlos1a@gmail.com
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-zinc-500">Ubicación</div>
                    <div className="font-medium">Ambato</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-zinc-500">Disponible</div>
                    <div className="font-medium text-green-500">Listo para trabajar</div>
                  </div>
                </div>

                <div className="mt-8">
                  <DownloadCvButton />
                </div>
              </GlassmorphicCard>
            </div>
          </div>
        </div>
      </section>

      {/* Habilidades */}
      <section id="skills" className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading title="Mis Competencias" subtitle="Tecnologías con las que trabajo" />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-16">
            <SkillBadge name="JavaScript" level={90} />
            <SkillBadge name="TypeScript" level={75} />
            <SkillBadge name="React" level={75} />
            <SkillBadge name="Next.js" level={60} />
            <SkillBadge name="Flutter" level={80} />
            <SkillBadge name="HTML/CSS" level={85} />
            <SkillBadge name="Tailwind CSS" level={60} />
            <SkillBadge name="Python" level={75} />
            <SkillBadge name="PostgreSQL" level={65} />
            <SkillBadge name="SQL Server" level={75} />
            <SkillBadge name="Docker" level={60} />
            <SkillBadge name="Odoo" level={65} />
            <SkillBadge name="Git" level={85} />
            <SkillBadge name="XML" level={65} />
            <SkillBadge name="Api Rest" level={85} />
            <SkillBadge name="C#" level={60} />
            <SkillBadge name=".Net" level={45} />
            <SkillBadge name="Django" level={50} />
          </div>
        </div>
      </section>

      {/* Sección de Proyectos */}
      <section id="projects" className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-sky-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading title="Proyectos" subtitle="Algunos trabajos recientes" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            <ProjectCard
              title="Radio Latacunga App"
              description="Una aplicación móvil que permite a los usuarios sintonizar y escuchar en vivo a la emisora
              y obtener información acerca de la insitutción. Desarrollda con Flutter"
              tags={["Flutter", "Dart", "App-móvil", "Stripe"]}
              image="/Radio_latacunga_logo.jpg?height=400&width=600"
              demoUrl="https://play.google.com/store/apps/details?id=com.radiolatacunga.radio&pcampaignid=web_share"
              repoUrl="https://github.com/Sinchiton/RadioLatacunga"
            />

            <ProjectCard
              title="Página Web Equinox"
              description="Sitio web corporativo de Equinox que ofrece información sobre la empresa y sus servicios y facilita la comunicación con clientes mediante una experiencia accesible e intuitiva."
              tags={["React", "CSS", "Javascript", "Typescript"]}
              image="/Equinox_logo.jpg?height=400&width=600"
              demoUrl="https://landing-page-innova.vercel.app/"
              repoUrl="https://github.com/mrmagicengineer-hash/LandingPage-Innova"
            />

            <ProjectCard
              title="Dllevando"
              description="Aplicación móvil que brinda servicios de transporte puerta a puerta para satisfaacer las necesidades
              de movilizarse de acuerdo a las restricciones de movilidad del COVID-19."
              tags={["QA tester", "Pruebas de APIs", "Pruebas Funcionales"]}
              image="/Dllevando_logo.png"
              demoUrl="http://www.dllevando.com/"
              repoUrl=""
            />
            <ProjectCard
              title="Portafolio Website"
              description="Este portafolio web está desarollado con Next.js y Tailwind CSS."
              tags={["Next.js", "Tailwind CSS", "TypeScript"]}
              image="/Portafolio.png?height=400&width=600"
              demoUrl="https://carlos-portafolio-30896dps.netlify.app/"
              repoUrl="https://github.com/CarlosChasi13/carlos-portfolio"
            />
            <ProjectCard
              title="Prowess Mentorías"
              description="Un sistema web para almacenar, recolectar datos, guardar información y generar recordatorios orientado a emprendedores
              y personas asociadas al proyecto “Asistencia Técnica para el fortalecimiento de
              Emprendimientos de personas refugiadas, solicitantes de asilo y personas de interés de ACNUR”,"
              tags={["React", "MySql", "Tailwind CSS", "Javascript"]}
              image="/Prowess_ec.png?height=400&width=600"
              demoUrl="https://mentorias.prowessec.com/"
              repoUrl="https://github.com/Modulo-Mentorias-Prowess/web_build_prowess_mentorias"
            />
          </div>
        </div>
      </section>

      {/* Sección de Experiencia/Trayectoria */}
      <section id="experience" className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading title="Experiencia Laboral" subtitle="Mi trayectoria profesional" />

          <div className="mt-16">
            <Timeline />
          </div>
        </div>
      </section>

      {/* Sección de Certificados */}
      <section id="certicates" className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-sky-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading title="Certificados" subtitle="Cursos seguidos" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            <CertificateCard
            image=""
            pdfUrl="certificados/Modelado_de_amenazas.pdf"
            title="Introducción al modelado de amenazas"
            duration="2 horas"
            modality="en línea"
            date="27 de Enero del 2025"
            />
            <CertificateCard
            image=""
            pdfUrl="certificados/CERTIFICADO CURSO CYBER SEGURIDA_Chasi Eugenio Carlos Alberto.pdf"
            title="Fundamentos de Ciberseguridad, Ciencia de Datos y Machine Learning
Aplicado a la Ciberseguridad"
            duration="12 horas"
            modality="presencial"
            date="15 de Marzo del 2025"
            />
            <CertificateCard
            image=""
            pdfUrl="certificados/Introduccion_a_IA.pdf"
            title="Introducción a los conceptos de inteligencia artificial"
            duration="2 horas"
            modality="en línea"
            date="21 de Junio del 2026"
            />
          </div>
        </div>
      </section>

      {/* Sección de Contacto */}
      <section id="contact" className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading title="Ponte En Contacto" subtitle="Vamos a trabajar" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-16">
            <GlassmorphicCard>
              <h3 className="text-2xl font-bold mb-6">Información de contacto</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                    <Mail className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-sm text-zinc-500">Email</div>
                    <div className="font-medium">chasicarlos1a@gmail.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                    <Linkedin className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-sm text-zinc-500">LinkedIn</div>
                    <div className="font-medium">linkedin.com/in/carlos-chasi-8246993b1/</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                    <Github className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-sm text-zinc-500">GitHub</div>
                    <div className="font-medium">github.com/CarlosChasi13</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-zinc-800">
                <h4 className="text-lg font-medium mb-4">Estadp</h4>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  <span>Disponible para oportunidades de proyecto y trabajo de tiempo completo</span>
                </div>
              </div>
            </GlassmorphicCard>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-12">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <Link href="/" className="font-bold text-xl">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-500">CA</span>
              <span className="text-white">Chasi</span>
            </Link>
            <p className="text-sm text-zinc-500 mt-2">
              © {new Date().getFullYear()} Carlos Chasi
            </p>
          </div>
          <div className="flex gap-4">
            <Link href="https://github.com/CarlosChasi13" target="_blank" rel="noopener noreferrer">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Button>
            </Link>
            <Link href="https://www.linkedin.com/in/carlos-chasi-8246993b1/" target="_blank" rel="noopener noreferrer">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Button>
            </Link>
            <Link href="mailto:chasicarlos1a@gmail.com">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </Button>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

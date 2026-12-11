"use client"

import { useState } from "react"
import Image from "next/image"
import type { Locale } from "@/lib/i18n"

const tabs = [
  { id: "locuinte", label: "Locuințe private" },
  { id: "comerciale", label: "Spații comerciale" },
  { id: "publice", label: "Clădiri publice" },
]

const projects = {
  locuinte: [
    {
      id: 1,
      image: "/photos/1.png"
    },
    {
      id: 2,
      image: "/photos/11.png"
    },
    {
      id: 3,
      image: "/photos/19.png"
    },
  ],
  comerciale: [
    {
      id: 4,
      image: "/photos/5.png"
    },
    {
      id: 5,
      image: "/photos/9.png"
    },
    {
      id: 6,
      image: "/photos/3.jpg"
    },
  ],
  publice: [
    {
      id: 7,
      image: "/photos/17.jpg"
    },
    {
      id: 8,
      image: "/photos/18.jpg"
    },
    {
      id: 9,
      image: "/photos/21.jpg"
    },
  ],
}

const projectCopy: Record<Locale, { tabs: string[]; title: string; subtitle: string; viewAll: string; inspiration: string; items: string[] }> = {
  ro: { tabs: ["Locuințe private", "Spații comerciale", "Clădiri publice"], title: "Idei pentru fiecare spațiu:", subtitle: "inspirație arhitecturală", viewAll: "Descoperă soluțiile AROFA", inspiration: "Imagine de inspirație", items: ["Vilă contemporană", "Casă de vacanță", "Apartament luminos", "Clădire de birouri", "Hotel boutique", "Restaurant contemporan", "Bibliotecă", "Centru cultural", "Spațiu medical"] },
  en: { tabs: ["Private homes", "Commercial spaces", "Public buildings"], title: "Ideas for every space:", subtitle: "architectural inspiration", viewAll: "Discover AROFA solutions", inspiration: "Inspiration image", items: ["Contemporary villa", "Holiday home", "Bright apartment", "Office building", "Boutique hotel", "Contemporary restaurant", "Library", "Cultural centre", "Healthcare space"] },
  fr: { tabs: ["Habitations privées", "Espaces commerciaux", "Bâtiments publics"], title: "Des idées pour chaque espace :", subtitle: "inspiration architecturale", viewAll: "Découvrir les solutions AROFA", inspiration: "Image d’inspiration", items: ["Villa contemporaine", "Maison de vacances", "Appartement lumineux", "Immeuble de bureaux", "Hôtel boutique", "Restaurant contemporain", "Bibliothèque", "Centre culturel", "Espace de santé"] },
  nl: { tabs: ["Privéwoningen", "Commerciële ruimtes", "Openbare gebouwen"], title: "Ideeën voor elke ruimte:", subtitle: "architecturale inspiratie", viewAll: "Ontdek AROFA-oplossingen", inspiration: "Inspiratiebeeld", items: ["Hedendaagse villa", "Vakantiewoning", "Licht appartement", "Kantoorgebouw", "Boetiekhotel", "Hedendaags restaurant", "Bibliotheek", "Cultureel centrum", "Zorgomgeving"] },
}

export function ProjectsTabs({ locale = "ro" }: { locale?: Locale }) {
  const [activeTab, setActiveTab] = useState("locuinte")
  const text = projectCopy[locale]
  const localizedTabs = tabs.map((tab, index) => ({ ...tab, label: text.tabs[index] }))

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-6 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-3xl lg:text-5xl">
            <span className="font-medium">{text.title}</span>
            <br />
            <span className="font-light">{text.subtitle}</span>
          </h2>
          
          {/* Tabs */}
          <div className="-mx-4 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0">
            <div className="flex min-w-max gap-2 sm:gap-3" role="tablist" aria-label={text.title}>
            {localizedTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`projects-tab-${tab.id}`}
                aria-selected={activeTab === tab.id}
                aria-controls={`projects-panel-${tab.id}`}
                tabIndex={activeTab === tab.id ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(event) => {
                  const currentIndex = localizedTabs.findIndex((item) => item.id === tab.id)
                  const nextIndex = event.key === "ArrowRight"
                    ? (currentIndex + 1) % localizedTabs.length
                    : event.key === "ArrowLeft"
                      ? (currentIndex - 1 + localizedTabs.length) % localizedTabs.length
                      : event.key === "Home"
                        ? 0
                        : event.key === "End"
                          ? localizedTabs.length - 1
                          : currentIndex
                  if (nextIndex === currentIndex) return
                  event.preventDefault()
                  const nextTab = localizedTabs[nextIndex]
                  setActiveTab(nextTab.id)
                  event.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`#projects-tab-${nextTab.id}`)?.focus()
                }}
                className={`min-h-11 whitespace-nowrap px-4 py-2 text-sm transition-colors ${
                  activeTab === tab.id
                    ? "bg-nardo text-white"
                    : "bg-secondary text-foreground hover:bg-primary/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        {Object.entries(projects).map(([category, categoryProjects]) => (
          <div
            key={category}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            role="tabpanel"
            id={`projects-panel-${category}`}
            aria-labelledby={`projects-tab-${category}`}
            tabIndex={0}
            hidden={activeTab !== category}
          >
            {categoryProjects.map((project) => (
              <div key={project.id} className="group relative aspect-[3/2] overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${text.inspiration}: ${text.items[project.id - 1]}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-anthracite/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="mb-1 text-xl font-medium">{text.items[project.id - 1]}</h3>
                  <p className="text-sm text-white/70">{text.inspiration}</p>
                </div>
              </div>
            ))}
          </div>
        ))}

      </div>
    </section>
  )
}

"use client"

import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function Footer() {
    return (
        <footer className="border-t bg-muted/40">
            <div className="container px-4 py-8 md:px-6 md:py-12">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold">ONG Espoir</h3>
                        <p className="text-sm text-muted-foreground">
                            Œuvrer pour un monde meilleur, une action à la fois. Rejoignez-nous dans notre mission.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold">Liens Rapides</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>
                                <Link href="/" className="hover:text-primary">
                                    Accueil
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="hover:text-primary">
                                    À Propos
                                </Link>
                            </li>
                            <li>
                                <Link href="/projects" className="hover:text-primary">
                                    Projets
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-primary">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold">Contact</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>123 Rue de l&apos;Espoir</li>
                            <li>75000 Paris, France</li>
                            <li>contact@ong-espoir.org</li>
                            <li>+33 1 23 45 67 89</li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold">Newsletter</h4>
                        <p className="text-sm text-muted-foreground">
                            Inscrivez-vous pour recevoir nos dernières actualités.
                        </p>
                        <form
                            className="flex flex-col gap-2 sm:flex-row sm:items-center"
                            onSubmit={(event) => {
                                event.preventDefault()
                                alert("Merci pour votre inscription à la newsletter !")
                            }}
                        >
                            <Input
                                type="email"
                                required
                                placeholder="Votre adresse email"
                                className="sm:max-w-xs"
                            />
                            <Button type="submit" className="w-full sm:w-auto">
                                S&apos;inscrire
                            </Button>
                        </form>
                    </div>
                </div>
                <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} ONG Espoir. Tous droits réservés.</p>
                </div>
            </div>
        </footer>
    )
}

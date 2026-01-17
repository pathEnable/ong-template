"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        // Ici vous connecteriez un service d'envoi d'email ou une API backend
        alert("Merci pour votre message ! Nous vous répondrons bientôt.");
    }

    return (
        <div className="container py-12 md:py-24 px-4 md:px-6">
            <div className="text-center mb-16">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">Contactez-nous</h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Vous avez une question, vous souhaitez devenir bénévole ou partenaire ? N'hésitez pas à nous écrire.
                </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
                <div className="space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Nos Coordonnées</CardTitle>
                            <CardDescription>Passez nous voir ou appelez-nous.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-start gap-4">
                                <MapPin className="h-6 w-6 text-primary mt-1" />
                                <div>
                                    <h3 className="font-semibold">Adresse</h3>
                                    <p className="text-muted-foreground">123 Rue de l'Espoir<br />75000 Paris, France</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <Phone className="h-6 w-6 text-primary" />
                                <div>
                                    <h3 className="font-semibold">Téléphone</h3>
                                    <p className="text-muted-foreground">+33 1 23 45 67 89</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <Mail className="h-6 w-6 text-primary" />
                                <div>
                                    <h3 className="font-semibold">Email</h3>
                                    <p className="text-muted-foreground">contact@ong-espoir.org</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="relative h-[300px] w-full rounded-xl overflow-hidden bg-muted">
                        {/* Placeholder for Map */}
                        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-muted-foreground/10">
                            <span className="flex items-center gap-2">
                                <MapPin className="h-5 w-5" />
                                Carte Google Maps
                            </span>
                        </div>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Envoyez-nous un message</CardTitle>
                        <CardDescription>Remplissez le formulaire ci-dessous.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName">Prénom</Label>
                                    <Input id="firstName" placeholder="Jean" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="lastName">Nom</Label>
                                    <Input id="lastName" placeholder="Dupont" required />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="jean.dupont@exemple.com" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="subject">Sujet</Label>
                                <Input id="subject" placeholder="Renseignement..." required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="message">Message</Label>
                                <Textarea
                                    id="message"
                                    placeholder="Votre message ici..."
                                    className="min-h-[150px]"
                                    required
                                />
                            </div>
                            <Button type="submit" className="w-full">Envoyer le message</Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

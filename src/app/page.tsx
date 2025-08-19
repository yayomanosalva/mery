import { Button } from '@/components/ui/button'

export default function Home() {
    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6">👋 Hola, soy Mery</h1>
            <p className="text-lg mb-6">Un proyecto hecho con amor y velocidad.</p>
            <Button>Haz clic en mí</Button>
        </div>
    )
}
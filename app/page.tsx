import Workspace from "@/components/Workspace";

export default function Home() {
    return (
        <main className="h-screen w-screen flex flex-col items-center justify-center bg-lab-dark relative overflow-hidden">
            <div className="absolute top-0 left-0 z-50 text-white text-xs opacity-50 pointer-events-none p-2">V 1.0.2 Stable</div>
            <div className="flex-1 w-full h-full relative">
                <Workspace />
            </div>
        </main>
    );
}

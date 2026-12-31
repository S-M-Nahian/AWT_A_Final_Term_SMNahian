import Link from "next/link";

export default function RenderingPage()
{
    return (
        <div>
            <h1>Rendering Methods</h1>

            <br />

            <Link href="/rendering/csr" className="text-blue-600 underline">
                CSR - Client Side Rendering
            </Link>

            <br /><br />

            <Link href="/rendering/ssr" className="text-blue-600 underline">
                SSR - Server Side Rendering
            </Link>

            <br /><br />

            <Link href="/rendering/ssg" className="text-blue-600 underline">
                SSG - Static Site Generation
            </Link>
        </div>
    );
}
